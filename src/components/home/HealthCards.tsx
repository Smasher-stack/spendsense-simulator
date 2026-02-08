import { Heart, PiggyBank } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

export function HealthCards() {
  const { user } = useAppStore();

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-primary';
    if (score >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Work';
  };

  return (
    <div className="mx-4 mt-4 grid grid-cols-2 gap-3 animate-slide-up" style={{ animationDelay: '0.3s' }}>
      <div className="p-4 glass-card rounded-2xl">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-destructive" />
          <span className="text-sm text-muted-foreground">Overall Score</span>
        </div>
        <p className={cn('text-3xl font-display font-bold', getScoreColor(user.overallScore))}>
          {user.overallScore}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {getScoreLabel(user.overallScore)}
        </p>
      </div>

      <div className="p-4 glass-card rounded-2xl">
        <div className="flex items-center gap-2 mb-2">
          <PiggyBank className="w-5 h-5 text-primary" />
          <span className="text-sm text-muted-foreground">Savings Rate</span>
        </div>
        <p className={cn('text-3xl font-display font-bold', getScoreColor(user.savingsRate * 3))}>
          {user.savingsRate}%
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          of monthly budget
        </p>
      </div>
    </div>
  );
}
