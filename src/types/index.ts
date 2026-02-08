export interface UserProfile {
  name: string;
  level: number;
  levelName: string;
  points: number;
  pointsToNextLevel: number;
  monthlyBudget: number;
  savings: number;
  overallScore: number;
  savingsRate: number;
}

export interface BudgetAllocation {
  needs: number;
  wants: number;
  savings: number;
}

export interface EmergencyScenario {
  id: string;
  title: string;
  description: string;
  amount: number;
  icon: string;
  category: 'medical' | 'device' | 'travel' | 'unexpected';
}

export interface EmergencyChoice {
  id: string;
  label: string;
  description: string;
  impact: {
    points: number;
    healthScore: number;
    savings?: number;
  };
}

export interface InvestmentOption {
  id: string;
  name: string;
  shortName: string;
  description: string;
  riskLevel: 'low' | 'medium' | 'high';
  expectedReturn: string;
  minInvestment: number;
  icon: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  category: 'vacation' | 'gadget' | 'education' | 'other';
  icon: string;
  color: string;
  createdAt: Date;
  targetDate?: Date;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface LevelInfo {
  level: number;
  name: string;
  minPoints: number;
  maxPoints: number;
  badge: string;
}

export const LEVELS: LevelInfo[] = [
  { level: 1, name: 'Beginner', minPoints: 0, maxPoints: 99, badge: '🌱' },
  { level: 2, name: 'Learner', minPoints: 100, maxPoints: 299, badge: '📚' },
  { level: 3, name: 'Saver', minPoints: 300, maxPoints: 599, badge: '💰' },
  { level: 4, name: 'Planner', minPoints: 600, maxPoints: 999, badge: '📊' },
  { level: 5, name: 'Expert', minPoints: 1000, maxPoints: Infinity, badge: '🏆' },
];
