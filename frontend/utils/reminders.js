// This file schedules and cancels local notifications on Android/iOS using expo-notifications.
// Sync calls are serialized on a promise chain: overlapping requests run only the latest plan next.
// Used by app/_layout.jsx, RemindersCard.jsx, RemindersSync.jsx, and utils/deleteAll.js.

import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { logWarn } from './log';

export const REMINDER_CHANNEL_ID = 'reminders';

let running = false;
let pending = null;

export function setupNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function ensureReminderPermission() {
  try {
    const existing = await Notifications.getPermissionsAsync();
    if (existing?.granted || existing?.status === 'granted') return true;
    const requested = await Notifications.requestPermissionsAsync();
    return Boolean(requested?.granted || requested?.status === 'granted');
  } catch (err) {
    logWarn(`Reminder permission request failed: ${err?.message || err}`);
    return false;
  }
}

async function ensureChannel(channelName) {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
    name: channelName || 'Reminders',
    importance: 5,
  });
}

async function runSync(plan, channelName) {
  let permOk = false;
  try {
    const perm = await Notifications.getPermissionsAsync();
    permOk = Boolean(perm?.granted || perm?.status === 'granted');
    if (!permOk) return { scheduled: 0, failed: 0, permission: false };
    await ensureChannel(channelName);
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (err) {
    logWarn(`Could not prepare reminder sync: ${err?.message || err}`);
    return { scheduled: 0, failed: (plan || []).length, permission: permOk };
  }

  let scheduled = 0;
  let failed = 0;
  for (const item of plan || []) {
    try {
      await Notifications.scheduleNotificationAsync({
        identifier: item.id,
        content: { title: item.title, body: item.body },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DATE,
          date: item.date,
          channelId: REMINDER_CHANNEL_ID,
        },
      });
      scheduled += 1;
    } catch (err) {
      logWarn(`Could not schedule reminder ${item.id}: ${err?.message || err}`);
      failed += 1;
    }
  }
  return { scheduled, failed, permission: true };
}

async function runCancel() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    return { ok: true };
  } catch (err) {
    logWarn(`Could not cancel reminders: ${err?.message || err}`);
    return { ok: false };
  }
}

function enqueue(job) {
  return new Promise((resolve) => {
    if (running) {
      const waiters = pending ? [...pending.waiters, resolve] : [resolve];
      pending = { ...job, waiters };
      return;
    }
    running = true;
    (async () => {
      let current = { ...job, waiters: [resolve] };
      while (current) {
        const res = current.cancel
          ? await runCancel()
          : await runSync(current.plan, current.channelName);
        current.waiters.forEach((done) => done(res));
        current = pending;
        pending = null;
      }
      running = false;
    })();
  });
}

export function cancelAllReminders() {
  return enqueue({ cancel: true });
}

export function syncReminders(plan, channelName) {
  return enqueue({ cancel: false, plan, channelName });
}
