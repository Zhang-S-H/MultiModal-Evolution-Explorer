export interface ModelInfo {
  id: string;
  name: string;
  year: string;
  type: 'Traditional' | 'Bridge' | 'Native';
  description: string;
  algorithmKey: string;
  paperUrl: string;
  githubUrl: string;
  features: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type ViewState = 'concept' | 'models' | 'tutor';
