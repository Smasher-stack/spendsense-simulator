import { Calculator, AlertTriangle, TrendingUp, Target, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const actions = [
  {
    id: 'budget',
    title: 'Budget Simulator',
    description: 'Plan your monthly spending',
    icon: Calculator,
    path: '/simulator',
    gradient: 'gradient-primary',
  },
  {
    id: 'savings',
    title: 'Savings Goals',
    description: 'Track your savings targets',
    icon: Target,
    path: '/savings-goals',
    gradient: 'gradient-gold',
  },
  {
    id: 'emergency',
    title: 'Emergency Test',
    description: 'Handle unexpected expenses',
    icon: AlertTriangle,
    path: '/emergency',
    gradient: 'gradient-warning',
  },
  {
    id: 'invest',
    title: 'Learn Investing',
    description: 'Explore investment options',
    icon: TrendingUp,
    path: '/learn',
    gradient: 'gradient-accent',
  },
];

export function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="mx-4 mt-6 mb-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
      <h2 className="text-lg font-display font-semibold text-foreground mb-3">
        Quick Actions
      </h2>
      <div className="space-y-3">
        {actions.map((action) => (
          <button
            key={action.id}
            onClick={() => navigate(action.path)}
            className="w-full p-4 glass-card rounded-2xl flex items-center gap-4 hover:bg-card/90 transition-all duration-200 active:scale-[0.98]"
          >
            <div className={`w-12 h-12 rounded-xl ${action.gradient} flex items-center justify-center`}>
              <action.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-semibold text-foreground">{action.title}</h3>
              <p className="text-sm text-muted-foreground">{action.description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        ))}
      </div>
    </div>
  );
}
