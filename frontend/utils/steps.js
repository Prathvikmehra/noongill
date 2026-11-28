// This file calculates the active, upcoming, and remaining timeline steps for an issue.
// It uses pure array filtering and number comparisons based on elapsed calendar days.
// It is used by case details and case list cards to determine what to do right now.

// Examples:
// const steps = [{ dayOffset: 0, who: 'Support' }, { dayOffset: 7, who: 'NCH' }];
// currentStep(steps, 3) -> { dayOffset: 0, who: 'Support' }
// nextStep(steps, 3) -> { dayOffset: 7, who: 'NCH' }
// daysToNext(steps, 3) -> 4; daysToNext(steps, 10) -> null

export function currentStep(steps, daysElapsed) {
  if (!Array.isArray(steps) || steps.length === 0) return null;
  if (typeof daysElapsed !== 'number' || isNaN(daysElapsed)) return null;
  // Sort ascending by dayOffset
  const sorted = [...steps].sort((a, b) => a.dayOffset - b.dayOffset);
  let active = sorted[0];
  for (const step of sorted) {
    if (step.dayOffset <= daysElapsed) {
      active = step;
    } else {
      break;
    }
  }
  return active;
}

export function nextStep(steps, daysElapsed) {
  if (!Array.isArray(steps) || steps.length === 0) return null;
  if (typeof daysElapsed !== 'number' || isNaN(daysElapsed)) return null;
  const sorted = [...steps].sort((a, b) => a.dayOffset - b.dayOffset);
  for (const step of sorted) {
    if (step.dayOffset > daysElapsed) {
      return step;
    }
  }
  return null;
}

export function daysToNext(steps, daysElapsed) {
  const next = nextStep(steps, daysElapsed);
  if (!next) return null;
  return Math.max(0, next.dayOffset - daysElapsed);
}
