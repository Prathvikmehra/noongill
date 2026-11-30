// This file keeps the last 10 warnings in memory only for the Settings debug info card.
// logWarn(message) logs to console.warn and stores plain text without any user data.
// Used by strings.js, lock.js, reminders.js, useContent.js, AppReadyGate, and DebugInfoCard.

const MAX_LOGS = 10;
const entries = [];

export function logWarn(message) {
  const text = String(message || '').trim();
  if (!text) return;
  console.warn(text);
  entries.push(text);
  if (entries.length > MAX_LOGS) {
    entries.splice(0, entries.length - MAX_LOGS);
  }
}

export function getLogs() {
  return [...entries];
}

export function clearLogs() {
  entries.length = 0;
}
