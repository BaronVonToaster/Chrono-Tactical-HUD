// Highly Customizable Recurrence & Routine Schedule Engine
// Supports: once, hourly (with active window), times_per_day, daily (all/weekdays/weekends),
// weekly (multi-day), monthly (day-of-month or Nth weekday), yearly, and end conditions.

const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const NTH_LABELS = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th', '-1': 'Last' };

export function parseDateStr(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function timeToMinutes(hhmm) {
  const [h, m] = (hhmm || '09:00').split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(totalMins) {
  const clamped = ((totalMins % 1440) + 1440) % 1440;
  const h = String(Math.floor(clamped / 60)).padStart(2, '0');
  const m = String(clamped % 60).padStart(2, '0');
  return `${h}:${m}`;
}

function daysBetween(a, b) {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.floor((utcB - utcA) / 86400000);
}

function getNthWeekdayOfMonth(year, month, weekday, nth) {
  if (nth === -1) {
    const lastDay = new Date(year, month + 1, 0);
    const diff = (lastDay.getDay() - weekday + 7) % 7;
    return lastDay.getDate() - diff;
  }
  const firstDay = new Date(year, month, 1);
  const offset = (weekday - firstDay.getDay() + 7) % 7;
  const day = 1 + offset + (nth - 1) * 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return day <= daysInMonth ? day : null;
}

export function doesRuleMatchDate(rule, targetDateStr) {
  if (!rule) return false;
  const startStr = rule.startDate || targetDateStr;
  if (targetDateStr < startStr) return false;
  if (rule.endType === 'on_date' && rule.endDate && targetDateStr > rule.endDate) {
    return false;
  }

  const start = parseDateStr(startStr);
  const target = parseDateStr(targetDateStr);
  const interval = Math.max(1, Number(rule.interval) || 1);
  const diffDays = daysBetween(start, target);

  switch (rule.type) {
    case 'once':
      return targetDateStr === startStr;

    case 'hourly':
    case 'times_per_day': {
      // Optional day-of-week filter even for hourly/times_per_day
      if (Array.isArray(rule.daysOfWeek) && rule.daysOfWeek.length > 0) {
        return rule.daysOfWeek.includes(target.getDay());
      }
      return true;
    }

    case 'daily': {
      if (rule.dailyFilter === 'weekdays') {
        const dow = target.getDay();
        if (dow === 0 || dow === 6) return false;
        return true;
      }
      if (rule.dailyFilter === 'weekends') {
        const dow = target.getDay();
        if (dow !== 0 && dow !== 6) return false;
        return true;
      }
      return diffDays % interval === 0;
    }

    case 'weekly': {
      const days = Array.isArray(rule.daysOfWeek) && rule.daysOfWeek.length > 0
        ? rule.daysOfWeek
        : [start.getDay()];
      if (!days.includes(target.getDay())) return false;
      const startWeekStart = new Date(start);
      startWeekStart.setDate(start.getDate() - start.getDay());
      const targetWeekStart = new Date(target);
      targetWeekStart.setDate(target.getDate() - target.getDay());
      const weeksDiff = Math.round(daysBetween(startWeekStart, targetWeekStart) / 7);
      return weeksDiff % interval === 0;
    }

    case 'monthly': {
      const monthsDiff =
        (target.getFullYear() - start.getFullYear()) * 12 +
        (target.getMonth() - start.getMonth());
      if (monthsDiff < 0 || monthsDiff % interval !== 0) return false;

      if (rule.monthlyMode === 'nth_weekday') {
        const nth = Number(rule.nthWeek) || 1;
        const weekday = Number(rule.nthWeekday ?? start.getDay());
        const matchedDay = getNthWeekdayOfMonth(
          target.getFullYear(),
          target.getMonth(),
          weekday,
          nth
        );
        return matchedDay === target.getDate();
      }

      const daysInMonth = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
      if (rule.dayOfMonth === 'last') {
        return target.getDate() === daysInMonth;
      }
      const dom = Math.min(Number(rule.dayOfMonth) || start.getDate(), daysInMonth);
      return target.getDate() === dom;
    }

    case 'yearly': {
      const yearsDiff = target.getFullYear() - start.getFullYear();
      if (yearsDiff < 0 || yearsDiff % interval !== 0) return false;
      return (
        target.getMonth() === start.getMonth() &&
        target.getDate() === start.getDate()
      );
    }

    default:
      return false;
  }
}

export function expandOccurrencesForDate(rule, targetDateStr, baseStartTime = '09:00', durationMinutes = 30) {
  if (!doesRuleMatchDate(rule, targetDateStr)) return [];
  const dur = Math.max(5, Number(durationMinutes) || 30);

  if (rule.type === 'hourly') {
    const stepHours = Math.max(1, Number(rule.interval) || 1);
    const stepMins = stepHours * 60;
    const winStart = timeToMinutes(rule.hourlyWindow?.start || '06:00');
    const winEnd = timeToMinutes(rule.hourlyWindow?.end || '22:00');
    const offset = timeToMinutes(baseStartTime) % 60;
    const results = [];
    let cursor = winStart - (winStart % 60) + offset;
    if (cursor < winStart) cursor += 60;
    while (cursor <= winEnd) {
      results.push({
        date: targetDateStr,
        startTime: minutesToTime(cursor),
        endTime: minutesToTime(cursor + dur)
      });
      cursor += stepMins;
    }
    return results;
  }

  if (rule.type === 'times_per_day') {
    const times = Array.isArray(rule.timesOfDay) && rule.timesOfDay.length > 0
      ? [...rule.timesOfDay].sort()
      : [baseStartTime];
    return times.map((t) => ({
      date: targetDateStr,
      startTime: t,
      endTime: minutesToTime(timeToMinutes(t) + dur)
    }));
  }

  const startM = timeToMinutes(baseStartTime);
  return [
    {
      date: targetDateStr,
      startTime: baseStartTime,
      endTime: minutesToTime(startM + dur)
    }
  ];
}

export function describeRecurrence(rule) {
  if (!rule) return 'One-time';
  const interval = Math.max(1, Number(rule.interval) || 1);
  let base = '';

  switch (rule.type) {
    case 'once':
      base = `Once on ${rule.startDate || 'selected date'}`;
      break;
    case 'hourly':
      base = `Every ${interval === 1 ? 'hour' : `${interval} hours`} (${rule.hourlyWindow?.start || '06:00'}–${rule.hourlyWindow?.end || '22:00'})`;
      break;
    case 'times_per_day': {
      const times = (rule.timesOfDay || []).join(', ') || '09:00';
      base = `Times daily: ${times}`;
      break;
    }
    case 'daily':
      if (rule.dailyFilter === 'weekdays') base = 'Every weekday (Mon–Fri)';
      else if (rule.dailyFilter === 'weekends') base = 'Every weekend (Sat–Sun)';
      else base = interval === 1 ? 'Every day' : `Every ${interval} days`;
      break;
    case 'weekly': {
      const days = (rule.daysOfWeek || []).map((d) => WEEKDAY_NAMES[d]).join(', ') || 'Weekly';
      base = `${interval === 1 ? 'Weekly' : `Every ${interval} weeks`} on ${days}`;
      break;
    }
    case 'monthly': {
      const prefix = interval === 1 ? 'Monthly' : `Every ${interval} months`;
      if (rule.monthlyMode === 'nth_weekday') {
        const nth = NTH_LABELS[rule.nthWeek] || '1st';
        const wd = WEEKDAY_NAMES[rule.nthWeekday ?? 1];
        base = `${prefix} on the ${nth} ${wd}`;
      } else {
        const dom = rule.dayOfMonth === 'last' ? 'last day' : `day ${rule.dayOfMonth || 1}`;
        base = `${prefix} on ${dom}`;
      }
      break;
    }
    case 'yearly':
      base = interval === 1 ? 'Yearly' : `Every ${interval} years`;
      break;
    default:
      base = 'Custom';
  }

  if (rule.endType === 'on_date' && rule.endDate) {
    base += ` until ${rule.endDate}`;
  }
  return base;
}
