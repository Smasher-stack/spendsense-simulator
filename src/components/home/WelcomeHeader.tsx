import { Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function WelcomeHeader() {
  const { user } = useAppStore();
  
  return (
    <div className="p-4 pt-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles className="w-5 h-5 text-primary animate-pulse-slow" />
        <span className="text-sm text-muted-foreground">Welcome back</span>
      </div>
      <h1 className="text-2xl font-display font-bold text-foreground">
        SpendSense
      </h1>
      <p className="text-muted-foreground text-sm mt-1">
        Your financial training companion
      </p>
    </div>
  );
}
