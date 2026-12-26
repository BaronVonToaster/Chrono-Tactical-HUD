// Local-first device persistence (localStorage + JSON export/import)
import { formatDateStr } from './recurrence.js';

const STORAGE_KEY = 'chrono_galactic_state_v1';

export function getDefaultState() {
  const today = formatDateStr(new Date());
  return {
    themeId: 'galactic-empire',
    soundEnabled: true,
    sfxSettings: {
      clicks: true,
      pomodoro: true,
      reminders: true
    },
    clock24h: true,
    pomodoro: {
      focusMinutes: 25,
      shortBreakMinutes: 5,
      longBreakMinutes: 15,
      cyclesBeforeLongBreak: 4,
      autoStartNext: false,
      completedCycles: 0
    },
    templates: [
      {
        id: 'tpl-imperial-command',
        name: 'Command Deck Daily Cadence',
        description: 'Structured tactical routine with morning briefing, deep work, and evening review.',
        blocks: [
          {
            id: 'blk-1',
            title: 'Sector Briefing & Telemetry Check',
            startTime: '08:00',
            durationMinutes: 30,
            category: 'briefing',
            linkedPomodoro: false,
            recurrence: {
              type: 'daily',
              interval: 1,
              dailyFilter: 'weekdays',
              startDate: today,
              endType: 'never'
            }
          },
          {
            id: 'blk-2',
            title: 'Deep Tactical Execution',
            startTime: '09:00',
            durationMinutes: 90,
            category: 'focus',
            linkedPomodoro: true,
            recurrence: {
              type: 'daily',
              interval: 1,
              dailyFilter: 'weekdays',
              startDate: today,
              endType: 'never'
            }
          },
          {
            id: 'blk-3',
            title: 'Hydration & Perimeter Stretch',
            startTime: '10:30',
            durationMinutes: 15,
            category: 'recovery',
            linkedPomodoro: false,
            recurrence: {
              type: 'hourly',
              interval: 3,
              hourlyWindow: { start: '09:00', end: '18:00' },
              startDate: today,
              endType: 'never'
            }
          },
          {
            id: 'blk-4',
            title: 'Holocron Sync & Log Review',
            startTime: '17:00',
            durationMinutes: 30,
            category: 'review',
            linkedPomodoro: false,
            recurrence: {
              type: 'weekly',
              interval: 1,
              daysOfWeek: [1, 3, 5],
              startDate: today,
              endType: 'never'
            }
          }
        ]
      },
      {
        id: 'tpl-jedi-discipline',
        name: 'Jedi Temple Meditation & Study',
        description: 'Balanced cadence of study, mindfulness breaks, and evening reflection.',
        blocks: [
          {
            id: 'blk-j1',
            title: 'Morning Force Centering',
            startTime: '07:00',
            durationMinutes: 20,
            category: 'recovery',
            linkedPomodoro: false,
            recurrence: {
              type: 'daily',
              interval: 1,
              dailyFilter: 'all',
              startDate: today,
              endType: 'never'
            }
          },
          {
            id: 'blk-j2',
            title: 'Archive Research Session',
            startTime: '10:00',
            durationMinutes: 60,
            category: 'focus',
            linkedPomodoro: true,
            recurrence: {
              type: 'times_per_day',
              timesOfDay: ['10:00', '14:30'],
              startDate: today,
              endType: 'never'
            }
          }
        ]
      }
    ],
    activeBlocks: [
      {
        id: 'act-1',
        title: 'Sector Briefing & Telemetry Check',
        startTime: '08:00',
        durationMinutes: 30,
        category: 'briefing',
        linkedPomodoro: false,
        recurrence: {
          type: 'daily',
          interval: 1,
          dailyFilter: 'weekdays',
          startDate: today,
          endType: 'never'
        }
      },
      {
        id: 'act-2',
        title: 'Deep Tactical Execution',
        startTime: '09:00',
        durationMinutes: 90,
        category: 'focus',
        linkedPomodoro: true,
        recurrence: {
          type: 'daily',
          interval: 1,
          dailyFilter: 'weekdays',
          startDate: today,
          endType: 'never'
        }
      },
      {
        id: 'act-3',
        title: 'Systems Status Check',
        startTime: '09:00',
        durationMinutes: 15,
        category: 'maintenance',
        linkedPomodoro: false,
        recurrence: {
          type: 'times_per_day',
          timesOfDay: ['09:00', '13:00', '18:00'],
          startDate: today,
          endType: 'never'
        }
      }
    ],
    tasks: [
      {
        id: 'tsk-1',
        title: 'Calibrate navigation arrays & review daily objectives',
        priority: 'high',
        dueDate: today,
        dueTime: '09:30',
        remindLeadMinutes: 10,
        completed: false,
        notifiedKey: '',
        recurrence: {
          type: 'daily',
          interval: 1,
          dailyFilter: 'weekdays',
          startDate: today,
          endType: 'never'
        }
      },
      {
        id: 'tsk-2',
        title: 'Monthly Holocron Archive Maintenance',
        priority: 'medium',
        dueDate: today,
        dueTime: '16:00',
        remindLeadMinutes: 15,
        completed: false,
        notifiedKey: '',
        recurrence: {
          type: 'monthly',
          interval: 1,
          monthlyMode: 'nth_weekday',
          nthWeek: 1,
          nthWeekday: 1,
          startDate: today,
          endType: 'never'
        }
      }
    ]
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const def = getDefaultState();
    return {
      ...def,
      ...parsed,
      sfxSettings: { ...def.sfxSettings, ...(parsed.sfxSettings || {}) },
      pomodoro: { ...def.pomodoro, ...(parsed.pomodoro || {}) }
    };
  } catch {
    return getDefaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to persist state:', e);
  }
}
