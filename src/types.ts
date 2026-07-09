export interface Mission {
  id: string;
  name: string;
  category: 'moon' | 'mars' | 'sun' | 'satellite' | 'launcher' | 'future' | 'scientific' | 'other';
  launchDate: string;
  rocket: string;
  objectives: string[];
  results: string;
  facts: string[];
  link?: string;
  image: string;
  decade: string;
}

export interface Scientist {
  id: string;
  name: string;
  title: string;
  bio: string;
  period: string;
  keyAchievements: string[];
  image: string;
}

export interface LaunchVehicle {
  id: string;
  name: string;
  status: 'Retired' | 'Active' | 'Under Development';
  payloadLEO: string;
  payloadGTO: string;
  stages: number;
  height: string;
  liftOffMass: string;
  description: string;
  launchesCount: string;
  successRate: string;
  image: string;
  specs: { [key: string]: string };
}

export interface Satellite {
  id: string;
  name: string;
  category: 'Communication' | 'Navigation' | 'Weather' | 'Earth Observation' | 'Scientific' | 'Military';
  launchDate: string;
  status: 'Active' | 'Decommissioned' | 'Inactive';
  purpose: string;
  description: string;
  image: string;
}

export interface Centre {
  id: string;
  name: string;
  abbreviation: string;
  location: string;
  latitude: number; // For mapping (0-100 scale coordinates)
  longitude: number; // For mapping (0-100 scale coordinates)
  responsibilities: string[];
  achievements: string[];
  image: string;
}

export interface Project {
  id: string;
  name: string;
  status: 'In Progress' | 'Announced' | 'Testing Phase';
  timeline: string;
  description: string;
  progress: number; // percentage
  objectives: string[];
  updates: string[];
  image: string;
}

export interface RoadmapItem {
  id: string;
  year: string;
  missionName: string;
  description: string;
  type: 'Lunar' | 'Interplanetary' | 'Manned' | 'Space Station' | 'Technology';
}

export interface Tribute {
  id: string;
  name: string;
  message: string;
  category: string;
  rating: number;
  date: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  snippet: string;
  url: string;
  thumbnail?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of option
  explanation: string;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  total: number;
  date: string;
}
