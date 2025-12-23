
// Fix: Added STARTER and PRO to PlanType enum to match components/Pricing.tsx
export enum PlanType {
  STARTER = 'STARTER',
  PRO = 'PRO',
  PREMIUM = 'PREMIUM'
}

// Fix: Added missing plan limits
export const PLAN_LIMITS = {
  [PlanType.STARTER]: 50,
  [PlanType.PRO]: 200,
  [PlanType.PREMIUM]: 999999
};

// Fix: Updated User interface to include status variants, isBlocked and expiresAt used in AdminPanel.tsx
export interface User {
  id: string;
  name: string;
  email: string;
  plan: PlanType;
  status: 'active' | 'pending';
  isBlocked?: boolean;
  expiresAt?: number;
  role?: 'admin' | 'user';
  imageCount?: number;
}

// Fix: Added ChatMessage interface required by ImageEditor.tsx
export interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  createdAt: number;
}

export interface AppState {
  user: User | null;
  history: GeneratedImage[];
  isLoggedIn: boolean;
  activeView: 'landing' | 'dashboard' | 'creator' | 'editor' | 'history' | 'support' | 'admin';
}

export interface ImageGenConfig {
  style: string;
  type: string;
  lighting: string;
}
