// Schedule entry for a specific time/location
export interface ScheduleEntry {
  time: string;
  location: string;
}

// A named schedule (e.g., "Rain (Option 1)", "Friday", "Regular Schedule")
export interface ScheduleBlock {
  name: string;
  entries: ScheduleEntry[];
}

// All schedules organized by season
export interface Schedule {
  Spring?: ScheduleBlock[];
  Summer?: ScheduleBlock[];
  Fall?: ScheduleBlock[];
  Winter?: ScheduleBlock[];
  Marriage?: ScheduleBlock[];
}

// Gift preferences
export interface Gifts {
  loved: string[];
  liked: string[];
  neutral: string[];
  disliked: string[];
  hated: string[];
}

// Birthday info
export interface Birthday {
  season: string;
  day: number;
}

// The main Villager interface
export interface Villager {
  name: string;
  url: string;
  image_url: string;
  birthday: Birthday;
  marriageable: boolean;
  gifts: Gifts;
  schedule: Schedule;
}