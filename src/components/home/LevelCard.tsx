import { Trophy, Star } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';
import { LEVELS } from '@/types';

export function LevelCard() {
  const { user } = useAppStore();
  
  const currentLevel = LEVELS.find(l => l.level === user.level) || LEVELS[0];
  const nextLevel = LEVELS.find(l => l.level === user.level + 1);
  
  const progressPercent = nextLevel
    ? ((user.points - currentLevel.minPoints) / (nextLevel.minPoints - currentLevel.minPoints)) * 100
    : 100;

  return (
    <div className="mx-4 mt-4 p-4 glass-card rounded-2xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-xl">
          {currentLevel.badge}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-foreground">
              Level {user.level} - {user.levelName}
            </h3>
            <div className="flex items-center gap-1 text-warning">
              <Star className="w-4 h-4 fill-warning" />
              <span className="font-semibold">{user.points}</span>
            </div>
          </div>
        </div>
      </div>
      
      <Progress value={progressPercent} className="h-2" />
      
      <div className="flex justify-between mt-2 text-xs text-muted-foreground">
        <span>{currentLevel.minPoints} pts</span>
        {nextLevel && <span>{user.pointsToNextLevel} pts to {nextLevel.name}</span>}
        {!nextLevel && <span>Max level reached!</span>}
      </div>
    </div>
  );
}
