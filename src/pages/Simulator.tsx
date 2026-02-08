import { useState, useEffect } from 'react';
import { ArrowLeft, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function Simulator() {
  const navigate = useNavigate();
  const { user, budget, updateBudget, addPoints, markModuleComplete, updateUser } = useAppStore();
  
  const [income, setIncome] = useState(user.monthlyBudget);
  const [needs, setNeeds] = useState(budget.needs);
  const [wants, setWants] = useState(budget.wants);
  const [savings, setSavings] = useState(budget.savings);

  const total = needs + wants + savings;
  const isValid = total === 100;
  const isOverspending = total > 100;

  const needsAmount = (income * needs) / 100;
  const wantsAmount = (income * wants) / 100;
  const savingsAmount = (income * savings) / 100;

  const getHealthStatus = () => {
    if (savings >= 20 && needs <= 50) return { label: 'Excellent', color: 'text-primary', icon: CheckCircle2 };
    if (savings >= 15 && needs <= 60) return { label: 'Good', color: 'text-accent', icon: CheckCircle2 };
    if (savings >= 10) return { label: 'Fair', color: 'text-warning', icon: Info };
    return { label: 'Needs Improvement', color: 'text-destructive', icon: AlertCircle };
  };

  const status = getHealthStatus();

  const handleSave = () => {
    if (!isValid) {
      toast.error('Allocations must total 100%');
      return;
    }

    updateBudget({ needs, wants, savings });
    updateUser({ monthlyBudget: income });
    addPoints(15);
    markModuleComplete('budget-simulator');
    toast.success('Budget saved! +15 points');
    navigate('/');
  };

  return (
    <div className="p-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">Budget Simulator</h1>
          <p className="text-sm text-muted-foreground">Plan your monthly spending</p>
        </div>
      </div>

      {/* Income Input */}
      <div className="glass-card rounded-2xl p-4 mb-4">
        <label className="text-sm text-muted-foreground mb-2 block">Monthly Income / Allowance</label>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-display font-bold text-foreground">₹</span>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="flex-1 bg-transparent text-2xl font-display font-bold text-foreground outline-none"
          />
        </div>
      </div>

      {/* Allocation Sliders */}
      <div className="glass-card rounded-2xl p-4 mb-4 space-y-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-foreground">Needs (Essentials)</span>
            <span className="text-primary font-semibold">{needs}% (₹{needsAmount.toLocaleString()})</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={needs}
            onChange={(e) => setNeeds(Number(e.target.value))}
            className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
          />
          <p className="text-xs text-muted-foreground mt-1">Rent, food, transport, utilities</p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-foreground">Wants (Lifestyle)</span>
            <span className="text-accent font-semibold">{wants}% (₹{wantsAmount.toLocaleString()})</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={wants}
            onChange={(e) => setWants(Number(e.target.value))}
            className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-accent"
          />
          <p className="text-xs text-muted-foreground mt-1">Entertainment, dining out, shopping</p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-foreground">Savings</span>
            <span className="text-success font-semibold">{savings}% (₹{savingsAmount.toLocaleString()})</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={savings}
            onChange={(e) => setSavings(Number(e.target.value))}
            className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-success"
          />
          <p className="text-xs text-muted-foreground mt-1">Emergency fund, investments, goals</p>
        </div>
      </div>

      {/* Total & Validation */}
      <div className={cn(
        'glass-card rounded-2xl p-4 mb-4',
        isOverspending && 'border-destructive/50'
      )}>
        <div className="flex justify-between items-center mb-2">
          <span className="font-medium text-foreground">Total Allocation</span>
          <span className={cn('font-bold', isValid ? 'text-primary' : 'text-destructive')}>
            {total}%
          </span>
        </div>
        <Progress 
          value={Math.min(total, 100)} 
          className="h-3"
          indicatorClassName={isOverspending ? 'bg-destructive' : undefined}
        />
        {isOverspending && (
          <div className="flex items-center gap-2 mt-3 text-destructive">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">Overspending by {total - 100}%!</span>
          </div>
        )}
        {!isValid && !isOverspending && (
          <p className="text-sm text-muted-foreground mt-2">
            Allocate remaining {100 - total}% to complete your budget
          </p>
        )}
      </div>

      {/* Health Status */}
      <div className="glass-card rounded-2xl p-4 mb-6">
        <div className="flex items-center gap-3">
          <status.icon className={cn('w-6 h-6', status.color)} />
          <div>
            <p className="text-sm text-muted-foreground">Financial Health Status</p>
            <p className={cn('font-display font-semibold', status.color)}>{status.label}</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          💡 Tip: The 50/30/20 rule suggests 50% needs, 30% wants, 20% savings
        </p>
      </div>

      <Button 
        variant="gradient" 
        size="lg" 
        className="w-full"
        onClick={handleSave}
        disabled={!isValid}
      >
        Save Budget Plan
      </Button>
    </div>
  );
}
