import { ArrowLeft, Trophy, Target, CheckCircle2, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Progress as ProgressBar } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';
import { LEVELS } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const achievements = [
  { id: 'budget-simulator', title: 'Budget Master', description: 'Complete the budget simulator', icon: '📊', points: 15 },
  { id: 'emergency-medical', title: 'Crisis Handler', description: 'Handle a medical emergency', icon: '🏥', points: 20 },
  { id: 'emergency-phone', title: 'Quick Thinker', description: 'Handle a device emergency', icon: '📱', points: 20 },
  { id: 'learn-fd', title: 'FD Explorer', description: 'Learn about Fixed Deposits', icon: '🏦', points: 10 },
  { id: 'learn-rd', title: 'RD Explorer', description: 'Learn about Recurring Deposits', icon: '📅', points: 10 },
  { id: 'learn-gold', title: 'Gold Explorer', description: 'Learn about Digital Gold', icon: '🪙', points: 10 },
  { id: 'learn-mf', title: 'MF Explorer', description: 'Learn about Mutual Funds', icon: '📊', points: 10 },
];

export default function Progress() {
  const navigate = useNavigate();
  const { user, completedModules, resetProgress } = useAppStore();

  const completedCount = completedModules.length;
  const totalAchievements = achievements.length;
  const progressPercent = (completedCount / totalAchievements) * 100;

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      resetProgress();
      toast.success('Progress reset successfully');
    }
  };

  return (
    <div className="p-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-display font-bold text-foreground">Your Progress</h1>
          <p className="text-sm text-muted-foreground">Track your learning journey</p>
        </div>
        <Button variant="outline" size="icon" onClick={handleReset}>
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      {/* Level Progress */}
      <div className="glass-card rounded-2xl p-6 mb-4">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center text-3xl">
            {LEVELS.find(l => l.level === user.level)?.badge}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-display font-bold text-foreground">
              Level {user.level}
            </h2>
            <p className="text-muted-foreground">{user.levelName}</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-display font-bold text-warning">{user.points}</p>
            <p className="text-xs text-muted-foreground">total points</p>
          </div>
        </div>

        <ProgressBar value={progressPercent} className="h-3 mb-2" />
        <p className="text-xs text-muted-foreground text-center">
          {completedCount} of {totalAchievements} achievements unlocked
        </p>
      </div>

      {/* Level Roadmap */}
      <div className="glass-card rounded-2xl p-4 mb-4">
        <h3 className="font-display font-semibold text-foreground mb-3">Level Roadmap</h3>
        <div className="space-y-2">
          {LEVELS.map((level) => {
            const isCompleted = user.level > level.level;
            const isCurrent = user.level === level.level;
            return (
              <div
                key={level.level}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-xl transition-all',
                  isCurrent && 'bg-primary/10 border border-primary/30',
                  isCompleted && 'opacity-60'
                )}
              >
                <div className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-lg',
                  isCurrent ? 'gradient-primary' : isCompleted ? 'bg-primary/20' : 'bg-secondary'
                )}>
                  {level.badge}
                </div>
                <div className="flex-1">
                  <p className={cn('font-medium', isCurrent && 'text-primary')}>
                    Level {level.level} - {level.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {level.minPoints}+ points
                  </p>
                </div>
                {isCompleted && <CheckCircle2 className="w-5 h-5 text-primary" />}
                {isCurrent && <Trophy className="w-5 h-5 text-warning animate-pulse-slow" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="glass-card rounded-2xl p-4">
        <h3 className="font-display font-semibold text-foreground mb-3">Achievements</h3>
        <div className="grid grid-cols-2 gap-3">
          {achievements.map((achievement) => {
            const isCompleted = completedModules.includes(achievement.id);
            return (
              <div
                key={achievement.id}
                className={cn(
                  'p-3 rounded-xl text-center transition-all',
                  isCompleted ? 'bg-primary/10 border border-primary/30' : 'bg-secondary/50 opacity-50'
                )}
              >
                <div className="text-2xl mb-1">{achievement.icon}</div>
                <p className="text-xs font-medium text-foreground">{achievement.title}</p>
                <p className="text-[10px] text-muted-foreground mt-1">+{achievement.points} pts</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
