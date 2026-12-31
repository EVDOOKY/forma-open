const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;

function dayNumber(date) {
  if (typeof date !== "string" || !datePattern.test(date)) {
    throw new TypeError("Expected a calendar date in YYYY-MM-DD format.");
  }
  const ms = Date.parse(date + "T00:00:00Z");
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== date) {
    throw new RangeError("Invalid calendar date: " + date);
  }
  return ms / DAY_MS;
}

function dateString(day) {
  return new Date(day * DAY_MS).toISOString().slice(0, 10);
}

function minute(time, allowMidnight = false) {
  if (allowMidnight && time === "24:00") return 1440;
  if (typeof time !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new TypeError("Expected a time in HH:MM format.");
  }
  return Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
}

function timeString(value) {
  return String(Math.floor(value / 60)).padStart(2, "0") + ":" +
    String(value % 60).padStart(2, "0");
}

function integer(value, label, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new RangeError(label + " must be an integer from " + min + " to " + max + ".");
  }
  return value;
}

function interval(start, end) {
  const first = minute(start);
  const last = minute(end, true);
  if (first === last) throw new RangeError("An interval must have a positive duration.");
  return { start: first, end: last < first ? last + 1440 : last };
}

function normalizeBlock(block) {
  const times = interval(block.start, block.end);
  const excluded = new Set((block.excludeDates ?? []).map(dayNumber));
  if (block.date !== undefined) {
    if (block.weekdays !== undefined || block.from !== undefined || block.through !== undefined) {
      throw new TypeError("A dated block cannot also have recurrence fields.");
    }
    const date = dayNumber(block.date);
    return { ...times, matches: (day) => day === date && !excluded.has(day) };
  }

  if (!Array.isArray(block.weekdays) || block.weekdays.length === 0) {
    throw new TypeError("A recurring block requires at least one weekday.");
  }
  const days = new Set(block.weekdays.map((d) => integer(d, "Weekday", 0, 6)));
  const from = block.from === undefined ? -Infinity : dayNumber(block.from);
  const through = block.through === undefined ? Infinity : dayNumber(block.through);
  if (from > through) throw new RangeError("Recurrence end precedes its start.");
  return {
    ...times,
    matches: (day) => day >= from && day <= through &&
      days.has(new Date(day * DAY_MS).getUTCDay()) && !excluded.has(day),
  };
}

function mergeIntervals(intervals) {
  const ordered = intervals.sort((a, b) => a.start - b.start || a.end - b.end);
  const merged = [];
  for (const interval of ordered) {
    const previous = merged[merged.length - 1];
    if (previous && interval.start <= previous.end) {
      previous.end = Math.max(previous.end, interval.end);
    } else {
      merged.push({ ...interval });
    }
  }
  return merged;
}

function busyOn(blocks, day, buffer) {
  const busy = [];
  // The previous night's block and the following day's buffered block may
  // extend into this date. The maximum buffer is one day.
  for (const block of blocks) {
    for (const offset of [-2, -1, 0, 1]) {
      if (!block.matches(day + offset)) continue;
      const start = Math.max(0, block.start + offset * 1440 - buffer);
      const end = Math.min(1440, block.end + offset * 1440 + buffer);
      if (start < end) busy.push({ start, end });
    }
  }
  return mergeIntervals(busy);
}

/**
 * Return chronological free windows in a caller-selected local calendar.
 * Dates and times are wall-clock values; no time zone conversion is performed.
 * @param {import("./index.js").SearchOptions} options
 * @returns {import("./index.js").Window[]}
 */
export function freeWindows(options) {
  const first = dayNumber(options.from);
  const last = dayNumber(options.through);
  if (last < first || last - first > 365) {
    throw new RangeError("Search range must contain 1 to 366 calendar days.");
  }
  const available = interval(options.dayStart ?? "08:00", options.dayEnd ?? "21:00");
  if (available.end > 1440) throw new RangeError("Daily availability must end on the same date.");
  const earliest = minute(options.earliestTime ?? "00:00");
  const deadline = minute(options.deadlineTime ?? "24:00", true);
  const buffer = integer(options.bufferMinutes ?? 0, "Buffer", 0, 1440);
  const blockedDates = new Set((options.excludeDates ?? []).map(dayNumber));
  const blocks = (options.busy ?? []).map(normalizeBlock);
  const result = [];
  const add = (day, start, end) => {
    if (start < end) {
      result.push({ date: dateString(day), start: timeString(start), end: timeString(end) });
    }
  };

  for (let day = first; day <= last; day++) {
    if (blockedDates.has(day)) continue;
    let cursor = Math.max(available.start, day === first ? earliest : 0);
    const limit = Math.min(available.end, day === last ? deadline : 1440);
    if (cursor >= limit) continue;
    for (const busy of busyOn(blocks, day, buffer)) {
      if (busy.end <= cursor) continue;
      if (busy.start >= limit) break;
      add(day, cursor, Math.min(busy.start, limit));
      cursor = Math.max(cursor, busy.end);
      if (cursor >= limit) break;
    }
    add(day, cursor, limit);
  }
  return result;
}

/** Return all aligned, potentially overlapping starts for a fixed-length session. */
export function findSlots(options) {
  const length = integer(options.durationMinutes, "Duration", 1, 1440);
  const step = integer(options.stepMinutes ?? 15, "Step", 1, 1440);
  const limit = integer(options.limit ?? 10, "Limit", 1, 10000);
  const result = [];
  for (const window of freeWindows(options)) {
    const from = minute(window.start);
    const through = minute(window.end, true);
    for (let start = Math.ceil(from / step) * step; start + length <= through; start += step) {
      result.push({ date: window.date, start: timeString(start), end: timeString(start + length) });
      if (result.length === limit) return result;
    }
  }
  return result;
}

/** Select the first available aligned session, or null. */
export function findSlot(options) {
  return findSlots({ ...options, limit: 1 })[0] ?? null;
}
