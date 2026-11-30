// This file schedules and cancels local notifications on Android/iOS using expo-notifications.
// It uses the Android 'reminders' channel and DATE triggers (bestEffort, no exact alarm needed).
// Used by app/_layout.jsx, RemindersCard.jsx, RemindersSync.jsx, and utils/deleteAll.js.

import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const REMINDER_CHANNEL_ID = 'reminders';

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
    console.warn('Reminder permission request failed:', err);
    return false;
  }
}

export async function cancelAllReminders() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    return { ok: true };
  } catch (err) {
    console.warn('Could not cancel reminders:', err);
    return { ok: false };
  }
}

async function ensureChannel(channelName) {
  if (Platform.OS !== 'android') return;
  await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
    name: channelName || 'Reminders',
    // AndroidImportance.DEFAULT = 5 in NotificationChannelManager.types.d.ts.
    importance: 5,
  });
}

export async function syncReminders(plan, channelName) {
  try {
    const perm = await Notifications.getPermissionsAsync();
    const granted = Boolean(perm?.granted || perm?.status === 'granted');
    if (!granted) return { scheduled: 0, failed: 0, permission: false };
    await ensureChannel(channelName);
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch (err) {
    console.warn('Could not prepare reminder sync:', err);
    return { scheduled: 0, failed: (plan || []).length, permission: false };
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
      console.warn(`Could not schedule reminder ${item.id}:`, err);
      failed += 1;
    }
  }
  return { scheduled, failed, permission: true };
}
