
export enum AppView {
  DASHBOARD = 'DASHBOARD',
  AI_CHAT = 'AI_CHAT',
  IMAGE_GEN = 'IMAGE_GEN',
  ANALYTICS = 'ANALYTICS'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface GeneratedImage {
  url: string;
  prompt: string;
  timestamp: Date;
}
