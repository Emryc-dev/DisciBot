export enum Category {
  Projects = 'Projects',
  Trading = 'Trading',
  Sport = 'Sport',
  Coding = 'Coding',
  Reading = 'Reading',
  Rest = 'Rest',
}

export interface Task {
  id: string;
  title: string;
  category: Category;
  duration: number; // in minutes
  points: number; // assigned score value
  completed: boolean;
  proofRequired: boolean;
  proofProvided?: string; // mock url or text note
}

export interface DayRecord {
  date: string; // ISO date string YYYY-MM-DD
  score: number;
  tasks: Task[];
  isRedDay: boolean;
  isPerfectDay: boolean;
  notes: string;
}

export interface UserSettings {
  minScoreToValidate: number;
  redDaysTolerance: number; // e.g., 3 red days = streak reset
  currentRedDayStrikes: number;
  currentStreak: number;
  totalDaysTracked: number;
}

export interface AppState {
  currentDate: string;
  dailyTasks: Task[];
  history: DayRecord[];
  settings: UserSettings;
  bankBalance: number;
}