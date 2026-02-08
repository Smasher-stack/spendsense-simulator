import { Wallet } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export function BudgetDisplay() {
  const { user } = useAppStore();

  return (
    <div className="mx-4 p-4 glass-card rounded-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <Wallet className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Monthly Budget</p>
            <p className="text-2xl font-display font-bold text-foreground">
              ₹{user.monthlyBudget.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Savings</p>
          <p className="text-lg font-semibold text-primary">
            ₹{user.savings.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
