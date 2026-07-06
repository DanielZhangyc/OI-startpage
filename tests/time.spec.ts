import { describe, it, expect } from 'vitest';
import { diffDuration, formatCountdownClock, formatRelative } from '../src/lib/utils/time';

describe('diffDuration', () => {
  it('computes days/hours/minutes/seconds for a future target', () => {
    const now = new Date('2026-01-01T00:00:00Z');
    const target = new Date('2026-01-03T02:15:00Z');

    expect(diffDuration(target, now)).toEqual({
      days: 2,
      hours: 2,
      minutes: 15,
      seconds: 0,
      isPast: false,
    });
  });

  it('marks past targets as isPast', () => {
    const now = new Date('2026-01-03T00:00:00Z');
    const target = new Date('2026-01-01T00:00:00Z');

    expect(diffDuration(target, now).isPast).toBe(true);
  });
});

describe('formatCountdownClock', () => {
  it('formats as T-HH:MM:SS, folding days into hours', () => {
    const now = new Date('2026-01-01T00:00:00Z');
    const target = new Date('2026-01-02T02:15:30Z');

    expect(formatCountdownClock(target, now)).toBe('T-26:15:30');
  });
});

describe('formatRelative', () => {
  it('formats multi-day gaps as "in Nd Nh"', () => {
    const now = new Date('2026-01-01T00:00:00Z');
    const target = new Date('2026-01-03T14:00:00Z');

    expect(formatRelative(target, now)).toBe('in 2d 14h');
  });
});
