import { useState } from 'react';
import { ArrowLeft, Plus, Target, Plane, Smartphone, GraduationCap, Gift, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppStore } from '@/store/useAppStore';
import { SavingsGoal } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const categoryConfig = {
  vacation: { icon: Plane, color: 'bg-blue-500', label: 'Vacation', emoji: '✈️' },
  gadget: { icon: Smartphone, color: 'bg-purple-500', label: 'Gadget', emoji: '📱' },
  education: { icon: GraduationCap, color: 'bg-green-500', label: 'Education', emoji: '🎓' },
  other: { icon: Gift, color: 'bg-orange-500', label: 'Other', emoji: '🎁' },
};

export default function SavingsGoals() {
  const navigate = useNavigate();
  const { savingsGoals, addSavingsGoal, contributeToGoal, deleteSavingsGoal, addPoints } = useAppStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [contributeDialogOpen, setContributeDialogOpen] = useState<string | null>(null);
  const [contributionAmount, setContributionAmount] = useState('');
  
  const [newGoal, setNewGoal] = useState({
    name: '',
    targetAmount: '',
    category: 'other' as SavingsGoal['category'],
  });

  const handleAddGoal = () => {
    if (!newGoal.name || !newGoal.targetAmount) {
      toast.error('Please fill in all fields');
      return;
    }

    const goal: SavingsGoal = {
      id: Date.now().toString(),
      name: newGoal.name,
      targetAmount: Number(newGoal.targetAmount),
      currentAmount: 0,
      category: newGoal.category,
      icon: categoryConfig[newGoal.category].emoji,
      color: categoryConfig[newGoal.category].color,
      createdAt: new Date(),
    };

    addSavingsGoal(goal);
    addPoints(10);
    toast.success('Goal created! +10 points');
    setNewGoal({ name: '', targetAmount: '', category: 'other' });
    setIsDialogOpen(false);
  };

  const handleContribute = (goalId: string) => {
    const amount = Number(contributionAmount);
    if (amount <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    contributeToGoal(goalId, amount);
    
    const goal = savingsGoals.find(g => g.id === goalId);
    if (goal && goal.currentAmount + amount >= goal.targetAmount) {
      addPoints(50);
      toast.success('🎉 Goal completed! +50 points');
    } else {
      addPoints(5);
      toast.success(`Added ₹${amount}! +5 points`);
    }
    
    setContributionAmount('');
    setContributeDialogOpen(null);
  };

  const handleDelete = (id: string) => {
    deleteSavingsGoal(id);
    toast.success('Goal deleted');
  };

  const totalSaved = savingsGoals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = savingsGoals.reduce((sum, goal) => sum + goal.targetAmount, 0);

  return (
    <div className="p-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-display font-bold text-foreground">Savings Goals</h1>
          <p className="text-sm text-muted-foreground">Track your targets</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="icon" className="gradient-primary rounded-full">
              <Plus className="w-5 h-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="font-display">Create New Goal</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div>
                <Label htmlFor="name">Goal Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., New iPhone"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="target">Target Amount (₹)</Label>
                <Input
                  id="target"
                  type="number"
                  placeholder="e.g., 50000"
                  value={newGoal.targetAmount}
                  onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>Category</Label>
                <Select
                  value={newGoal.category}
                  onValueChange={(value) => setNewGoal({ ...newGoal, category: value as SavingsGoal['category'] })}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(categoryConfig).map(([key, config]) => (
                      <SelectItem key={key} value={key}>
                        <span className="flex items-center gap-2">
                          {config.emoji} {config.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleAddGoal} className="w-full gradient-primary">
                Create Goal
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Card */}
      <div className="glass-card rounded-2xl p-5 mb-4 gradient-accent">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-xl bg-background/20 flex items-center justify-center">
            <Target className="w-6 h-6 text-foreground" />
          </div>
          <div className="flex-1">
            <p className="text-sm text-foreground/80">Total Progress</p>
            <p className="text-2xl font-display font-bold text-foreground">
              ₹{totalSaved.toLocaleString()} / ₹{totalTarget.toLocaleString()}
            </p>
          </div>
        </div>
        <Progress 
          value={totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0} 
          className="h-3" 
        />
        <p className="text-xs text-foreground/70 mt-2 text-center">
          {savingsGoals.length} active goal{savingsGoals.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Goals List */}
      {savingsGoals.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-secondary flex items-center justify-center mb-4">
            <Target className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-display font-semibold text-foreground mb-2">No Goals Yet</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Start by creating your first savings goal!
          </p>
          <Button onClick={() => setIsDialogOpen(true)} className="gradient-primary">
            <Plus className="w-4 h-4 mr-2" /> Create Goal
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {savingsGoals.map((goal) => {
            const config = categoryConfig[goal.category];
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            const isCompleted = goal.currentAmount >= goal.targetAmount;
            
            return (
              <div
                key={goal.id}
                className={cn(
                  'glass-card rounded-2xl p-4 transition-all',
                  isCompleted && 'border border-green-500/30 bg-green-500/5'
                )}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-2xl', config.color)}>
                    {goal.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">{goal.name}</h3>
                      {isCompleted && <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">✓ Complete</span>}
                    </div>
                    <p className="text-sm text-muted-foreground">{config.label}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(goal.id)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">₹{goal.currentAmount.toLocaleString()}</span>
                    <span className="text-foreground font-medium">₹{goal.targetAmount.toLocaleString()}</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1 text-right">
                    {progress.toFixed(0)}% saved
                  </p>
                </div>

                {!isCompleted && (
                  <Dialog 
                    open={contributeDialogOpen === goal.id} 
                    onOpenChange={(open) => setContributeDialogOpen(open ? goal.id : null)}
                  >
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        <Plus className="w-4 h-4 mr-2" /> Add Money
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle className="font-display">Contribute to {goal.name}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 mt-4">
                        <div>
                          <Label>Amount (₹)</Label>
                          <Input
                            type="number"
                            placeholder="Enter amount"
                            value={contributionAmount}
                            onChange={(e) => setContributionAmount(e.target.value)}
                            className="mt-1"
                          />
                          <p className="text-xs text-muted-foreground mt-2">
                            Remaining: ₹{(goal.targetAmount - goal.currentAmount).toLocaleString()}
                          </p>
                        </div>
                        <Button 
                          onClick={() => handleContribute(goal.id)} 
                          className="w-full gradient-primary"
                        >
                          Add to Savings
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}