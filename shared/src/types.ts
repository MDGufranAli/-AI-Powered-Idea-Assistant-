// Define shared interface types for the application
export interface IdeaRequest {
  topic: string;
  niche: string;
}

export interface IdeaResponse {
  reelIdea: string;
  caption: string;
  hashtags: string[];
  openingHook: string;
  createdAt?: Date;
}

export interface InsightData {
  date: string;
  followers: number;
  engagement: number;
}

export interface BestPostingTime {
  day: string;
  time: string;
  engagementRate: number;
}

export interface InsightsResponse {
  followerData: InsightData[];
  engagementData: InsightData[];
  bestPostingTimes: BestPostingTime[];
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Theme related types
export type ThemeMode = 'light' | 'dark';

export interface AppState {
  theme: ThemeMode;
  user: User | null;
}
