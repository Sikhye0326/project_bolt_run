export interface AppUser {
  uid: string;
  displayName: string;
  photoURL: string;
}

export interface RunningRecord {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  date: string;
  distance: number;
  duration: number;
  memo: string;
  createdAt: number;
  zapCount: number;
  zappedByMe: boolean;
}

export interface Comment {
  id: string;
  recordId: string;
  userId: string;
  userName: string;
  userPhoto: string;
  text: string;
  createdAt: number;
}

export interface MatePost {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  title: string;
  date: string;
  time: string;
  location: string;
  pace: string;
  capacity: number;
  description: string;
  createdAt: number;
  applicantCount: number;
  appliedByMe: boolean;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  text: string;
  createdAt: number;
}
