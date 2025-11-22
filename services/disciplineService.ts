import { AppState, DayRecord, Task, UserSettings, Category } from '../types';

const STORAGE_KEY = 'emryc_discipline_data_v1';

const DEFAULT_SETTINGS: UserSettings = {
  minScoreToValidate: 70,
  redDaysTolerance: 3,
  currentRedDayStrikes: 0,
  currentStreak: 0,
  totalDaysTracked: 0,
};

const INITIAL_STATE: AppState = {
  currentDate: new Date().toISOString().split('T')[0],
  dailyTasks: [],
  history: [],
  settings: DEFAULT_SETTINGS,
  bankBalance: 0,
};

export const loadState = (): AppState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Simple migration/check to ensure date is current
      const today = new Date().toISOString().split('T')[0];
      if (parsed.currentDate !== today) {
         // It's a new day, tasks should be reset or carried over?
         // For simplicity, we keep the old tasks but the user must reset them manually or we could archive them.
         // In this strict engine, we'll assume the user validates the previous day before starting a new one.
         // If they didn't, it's handled in the UI "New Day" flow.
         parsed.currentDate = today;
      }
      // Migration for bankBalance if it doesn't exist in old data
      if (parsed.bankBalance === undefined) {
        parsed.bankBalance = 0;
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load state', e);
  }
  return INITIAL_STATE;
};

export const saveState = (state: AppState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const calculateDailyScore = (tasks: Task[]): number => {
  if (tasks.length === 0) return 0;
  const totalPoints = tasks.reduce((acc, t) => acc + t.points, 0);
  const completedPoints = tasks
    .filter((t) => t.completed)
    .reduce((acc, t) => acc + t.points, 0);
  
  return totalPoints === 0 ? 0 : Math.round((completedPoints / totalPoints) * 100);
};

export const validateDay = (
  state: AppState, 
  notes: string
): AppState => {
  const score = calculateDailyScore(state.dailyTasks);
  const isPerfect = score === 100;
  const isRed = score < state.settings.minScoreToValidate;

  const newRecord: DayRecord = {
    date: state.currentDate,
    score,
    tasks: [...state.dailyTasks],
    isRedDay: isRed,
    isPerfectDay: isPerfect,
    notes,
  };

  let newSettings = { ...state.settings };
  newSettings.totalDaysTracked += 1;

  if (isRed) {
    newSettings.currentRedDayStrikes += 1;
    if (newSettings.currentRedDayStrikes >= newSettings.redDaysTolerance) {
      newSettings.currentStreak = 0;
      newSettings.currentRedDayStrikes = 0; // Reset strikes after punishment
    }
  } else {
    newSettings.currentStreak += 1;
    // Optional: Reduce strikes if good day? Strict mode says no, usually.
  }

  // Archive the day
  const newHistory = [newRecord, ...state.history];

  // Reset tasks for next day (or keep empty)
  const nextDayState: AppState = {
    ...state,
    history: newHistory,
    settings: newSettings,
    dailyTasks: [], // Clear tasks for the next day
  };

  saveState(nextDayState);
  return nextDayState;
};