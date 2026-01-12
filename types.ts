export interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  sources?: Array<{ title: string; uri: string }>;
}

export interface TaskStatus {
  id: string;
  title: string;
  status: 'pending' | 'completed' | 'processing';
  progress: number;
}

export enum SidebarTab {
  PRICING = 'PRICING',
  SI_COMPARE = 'S&I 비교'
}
