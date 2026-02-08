import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, BudgetAllocation, ChatMessage, SavingsGoal, LEVELS } from '@/types';

interface AppState {
  user: UserProfile;
  budget: BudgetAllocation;
  chatHistory: ChatMessage[];
  completedModules: string[];
  savingsGoals: SavingsGoal[];
  
  // Actions
  updateUser: (updates: Partial<UserProfile>) => void;
  addPoints: (points: number) => void;
  updateBudget: (budget: BudgetAllocation) => void;
  addChatMessage: (message: ChatMessage) => void;
  clearChatHistory: () => void;
  markModuleComplete: (moduleId: string) => void;
  resetProgress: () => void;
  adjustSavings: (amount: number) => void;
  updateHealthScore: (change: number) => void;
  addSavingsGoal: (goal: SavingsGoal) => void;
  updateSavingsGoal: (id: string, updates: Partial<SavingsGoal>) => void;
  deleteSavingsGoal: (id: string) => void;
  contributeToGoal: (id: string, amount: number) => void;
}

const initialUser: UserProfile = {
  name: 'Student',
  level: 1,
  levelName: 'Beginner',
  points: 0,
  pointsToNextLevel: 100,
  monthlyBudget: 5000,
  savings: 1000,
  overallScore: 75,
  savingsRate: 20,
};

const initialBudget: BudgetAllocation = {
  needs: 50,
  wants: 30,
  savings: 20,
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: initialUser,
      budget: initialBudget,
      chatHistory: [],
      completedModules: [],
      savingsGoals: [],

      updateUser: (updates) =>
        set((state) => ({
          user: { ...state.user, ...updates },
        })),

      addPoints: (points) =>
        set((state) => {
          const newPoints = state.user.points + points;
          const currentLevel = LEVELS.find(
            (l) => newPoints >= l.minPoints && newPoints <= l.maxPoints
          ) || LEVELS[LEVELS.length - 1];
          
          const nextLevel = LEVELS.find((l) => l.level === currentLevel.level + 1);
          const pointsToNext = nextLevel ? nextLevel.minPoints - newPoints : 0;

          return {
            user: {
              ...state.user,
              points: newPoints,
              level: currentLevel.level,
              levelName: currentLevel.name,
              pointsToNextLevel: pointsToNext,
            },
          };
        }),

      updateBudget: (budget) =>
        set((state) => ({
          budget,
          user: {
            ...state.user,
            savingsRate: budget.savings,
          },
        })),

      addChatMessage: (message) =>
        set((state) => ({
          chatHistory: [...state.chatHistory, message],
        })),

      clearChatHistory: () =>
        set({ chatHistory: [] }),

      markModuleComplete: (moduleId) =>
        set((state) => ({
          completedModules: state.completedModules.includes(moduleId)
            ? state.completedModules
            : [...state.completedModules, moduleId],
        })),

      resetProgress: () =>
        set({
          user: initialUser,
          budget: initialBudget,
          chatHistory: [],
          completedModules: [],
          savingsGoals: [],
        }),

      adjustSavings: (amount) =>
        set((state) => ({
          user: {
            ...state.user,
            savings: Math.max(0, state.user.savings + amount),
          },
        })),

      updateHealthScore: (change) =>
        set((state) => ({
          user: {
            ...state.user,
            overallScore: Math.min(100, Math.max(0, state.user.overallScore + change)),
          },
        })),

      addSavingsGoal: (goal) =>
        set((state) => ({
          savingsGoals: [...state.savingsGoals, goal],
        })),

      updateSavingsGoal: (id, updates) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.map((goal) =>
            goal.id === id ? { ...goal, ...updates } : goal
          ),
        })),

      deleteSavingsGoal: (id) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.filter((goal) => goal.id !== id),
        })),

      contributeToGoal: (id, amount) =>
        set((state) => ({
          savingsGoals: state.savingsGoals.map((goal) =>
            goal.id === id
              ? { ...goal, currentAmount: Math.min(goal.targetAmount, goal.currentAmount + amount) }
              : goal
          ),
        })),
    }),
    {
      name: 'spendsense-storage',
    }
  )
);
