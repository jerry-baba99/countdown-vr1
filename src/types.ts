export type AppStage = 'COUNTDOWN' | 'ORIENTATION_ALERT' | 'VIDEO_PLAYER' | 'BIRTHDAY_WISH';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isCompleted: boolean;
}

export interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  speed: number;
  color: string;
}
