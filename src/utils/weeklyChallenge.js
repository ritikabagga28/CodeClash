// ============================================================================
// Weekly Challenge Engine
// Deterministically selects a random challenge every week (Monday–Sunday)
// using a seeded Fisher-Yates cycle so questions feel fresh and never repeat
// back-to-back within a cycle.
// ============================================================================

export const WEEKLY_BONUS_XP = 75;
export const WEEKLY_BONUS_POINTS = 150;

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MS_PER_WEEK = 7 * MS_PER_DAY;
const EPOCH_MONDAY_UTC = Date.UTC(2026, 0, 5); // Monday, Jan 5, 2026

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function getMondayStart(date = new Date()) {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0 = Sun, 1 = Mon, ...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  d.setHours(0, 0, 0, 0);
  return d;
}

function getIsoWeekInfo(mondayDate) {
  // For a Monday date, Thursday of the same week is +3 days and determines the ISO year/week.
  const thursday = new Date(
    mondayDate.getFullYear(),
    mondayDate.getMonth(),
    mondayDate.getDate() + 3
  );
  const isoYear = thursday.getFullYear();
  const jan4 = new Date(isoYear, 0, 4);
  const jan4Day = jan4.getDay() === 0 ? 7 : jan4.getDay();
  const week1Monday = new Date(isoYear, 0, 4 - (jan4Day - 1));
  const diffDays = Math.round(
    (Date.UTC(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate()) -
      Date.UTC(week1Monday.getFullYear(), week1Monday.getMonth(), week1Monday.getDate())) /
      MS_PER_DAY
  );
  const weekNumber = Math.floor(diffDays / 7) + 1;
  const paddedWeek = String(weekNumber).padStart(2, "0");
  return {
    isoYear,
    weekNumber,
    weekKey: `${isoYear}-W${paddedWeek}`,
  };
}

export function getWeekWindow(now = new Date(), offsetWeeks = 0) {
  const baseMonday = getMondayStart(now);
  const start = new Date(
    baseMonday.getFullYear(),
    baseMonday.getMonth(),
    baseMonday.getDate() + offsetWeeks * 7
  );
  const end = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate() + 7
  );
  const sunday = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate() + 6
  );

  const { isoYear, weekNumber, weekKey } = getIsoWeekInfo(start);
  const fmt = (d) =>
    d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  const msRemaining = Math.max(0, end.getTime() - now.getTime());

  return {
    weekKey,
    isoYear,
    weekNumber,
    start,
    end,
    sunday,
    dateRange: `${fmt(start)} – ${fmt(sunday)}`,
    msRemaining,
    offsetWeeks,
  };
}

export function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, "0");
  return {
    days,
    hours,
    minutes,
    seconds,
    label: `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`,
  };
}

function getShuffledPoolForCycle(challenges, cycle) {
  const list = [...challenges];
  const rand = mulberry32(hashString(`codeclash-weekly-cycle-v1-${cycle}`));
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function getWeeklyChallenge(challenges, offsetWeeks = 0, now = new Date()) {
  if (!Array.isArray(challenges) || challenges.length === 0) return null;

  const windowInfo = getWeekWindow(now, offsetWeeks);
  const startUtc = Date.UTC(
    windowInfo.start.getFullYear(),
    windowInfo.start.getMonth(),
    windowInfo.start.getDate()
  );
  const absoluteWeek = Math.round((startUtc - EPOCH_MONDAY_UTC) / MS_PER_WEEK);
  const n = challenges.length;
  const cycle = Math.floor(absoluteWeek / n);
  const pos = ((absoluteWeek % n) + n) % n;

  const shuffled = getShuffledPoolForCycle(challenges, cycle);
  const challenge = shuffled[pos];

  return {
    ...windowInfo,
    challenge,
    bonusXp: WEEKLY_BONUS_XP,
    bonusPoints: WEEKLY_BONUS_POINTS,
    isCurrent: offsetWeeks === 0,
  };
}

export async function loadWeeklyChallengeAsync(offsetWeeks = 0, now = new Date()) {
  const { CHALLENGES } = await import("../data/challenges");
  return getWeeklyChallenge(CHALLENGES, offsetWeeks, now);
}

export async function loadWeeklyArchiveBatch(startOffset = -1, count = 4, now = new Date()) {
  const { CHALLENGES } = await import("../data/challenges");
  const items = [];
  for (let i = 0; i < count; i++) {
    const entry = getWeeklyChallenge(CHALLENGES, startOffset - i, now);
    if (entry) items.push(entry);
  }
  return items;
}
