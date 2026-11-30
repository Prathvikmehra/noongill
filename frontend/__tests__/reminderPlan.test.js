// This file tests time-based filtering in planReminders using controlled morning and afternoon Date clocks.
// It verifies reminders due at 09:00 today are included at 08:00 and skipped at 15:00.
// Run with "npm test" in frontend/ alongside the reminder and screen suites.

import { t } from '../data/strings';
import { addDays, todayText } from '../utils/dates';
import { planReminders } from '../utils/reminderPlan';
import ladders from '../data/content/ladders.json';

test('planReminders includes today 09:00 at 08:00 and skips it at 15:00 while keeping future case steps', () => {
  const day = todayText();
  const [y, m, d] = day.split('-').map(Number);
  const medicines = [
    {
      id: 'm1',
      name: 'Dolo',
      lastRefill: addDays(day, -30),
      refillEvery: '30',
    },
  ];
  const records = { me: { udgam: { status: 'notChecked', followUp: day } } };
  const cases = [
    { id: 'c1', issue: 'refund', company: 'Shop', createdOn: day },
  ];

  const morning = planReminders({
    cases,
    medicines,
    records,
    ladders: ladders.items,
    today: day,
    now: new Date(y, m - 1, d, 8, 0, 0, 0),
    t,
  }).map((r) => r.id);

  const afternoon = planReminders({
    cases,
    medicines,
    records,
    ladders: ladders.items,
    today: day,
    now: new Date(y, m - 1, d, 15, 0, 0, 0),
    t,
  }).map((r) => r.id);

  expect(morning).toContain('med-m1');
  expect(morning).toContain('money-me-udgam');
  expect(afternoon).not.toContain('med-m1');
  expect(afternoon).not.toContain('money-me-udgam');
  expect(afternoon).toContain('case-c1-refund-step-7');
});
