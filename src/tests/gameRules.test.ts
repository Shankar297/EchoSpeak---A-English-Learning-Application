import { describe, it, expect } from 'vitest';
import { calculateUserLevel, updateStreakOnPractice } from '../utils/gameRules';
import { getTodayDateString, getYesterdayDateString } from '../utils/dateUtils';

describe('Game Rules & XP Calculations', () => {
  it('correctly calculates user level from XP', () => {
    expect(calculateUserLevel(0).level).toBe(1);
    expect(calculateUserLevel(249).level).toBe(1);
    expect(calculateUserLevel(250).level).toBe(2);
    expect(calculateUserLevel(500).level).toBe(3);
    expect(calculateUserLevel(550).currentXpInLevel).toBe(50);
  });

  it('correctly increments streak when practiced consecutive days', () => {
    const yesterday = getYesterdayDateString();
    const result = updateStreakOnPractice(yesterday, 5, 5);

    expect(result.newStreak).toBe(6);
    expect(result.newLongest).toBe(6);
    expect(result.isNewDay).toBe(true);
  });

  it('maintains streak on duplicate same-day practice', () => {
    const today = getTodayDateString();
    const result = updateStreakOnPractice(today, 5, 10);

    expect(result.newStreak).toBe(5);
    expect(result.newLongest).toBe(10);
    expect(result.todayUpdated).toBe(false);
  });

  it('resets streak to 1 when a day is missed', () => {
    const result = updateStreakOnPractice('2025-01-01', 12, 12, false);

    expect(result.newStreak).toBe(1);
    expect(result.newLongest).toBe(12);
  });
});
