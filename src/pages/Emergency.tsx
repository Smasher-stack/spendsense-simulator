import { useState, useEffect } from 'react';
import { ArrowLeft, Shuffle, Heart, Wallet, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { EmergencyScenario, EmergencyChoice } from '@/types';

const scenarios: EmergencyScenario[] = [
  {
    id: 'medical',
    title: 'Medical Emergency',
    description: 'You suddenly need to visit a doctor and buy medicines for an unexpected illness.',
    amount: 2000,
    icon: '🏥',
    category: 'medical',
  },
  {
    id: 'phone',
    title: 'Phone Repair',
    description: 'Your smartphone screen cracked and needs immediate repair for work/study.',
    amount: 3500,
    icon: '📱',
    category: 'device',
  },
  {
    id: 'travel',
    title: 'Emergency Travel',
    description: 'A family member needs you urgently. You must travel home immediately.',
    amount: 5000,
    icon: '✈️',
    category: 'travel',
  },
  {
    id: 'laptop',
    title: 'Laptop Breakdown',
    description: 'Your laptop stopped working right before an important deadline.',
    amount: 4000,
    icon: '💻',
    category: 'device',
  },
];

const getChoices = (scenario: EmergencyScenario, savings: number): EmergencyChoice[] => [
  {
    id: 'use-savings',
    label: 'Use Savings',
    description: `Pay ₹${scenario.amount} from your emergency fund`,
    impact: {
      points: savings >= scenario.amount ? 20 : -10,
      healthScore: savings >= scenario.amount ? 5 : -15,
      savings: -scenario.amount,
    },
  },
  {
    id: 'adjust-spending',
    label: 'Adjust Spending',
    description: 'Cut expenses this month to cover the cost',
    impact: {
      points: 15,
      healthScore: 3,
    },
  },
  {
    id: 'borrow',
    label: 'Borrow Money',
    description: 'Ask friends or family for help',
    impact: {
      points: 5,
      healthScore: -5,
    },
  },
];

export default function Emergency() {
  const navigate = useNavigate();
  const { user, addPoints, updateHealthScore, adjustSavings, markModuleComplete } = useAppStore();
  
  const [currentScenario, setCurrentScenario] = useState<EmergencyScenario | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    generateScenario();
  }, []);

  const generateScenario = () => {
    const randomIndex = Math.floor(Math.random() * scenarios.length);
    setCurrentScenario(scenarios[randomIndex]);
    setSelectedChoice(null);
    setShowResult(false);
  };

  const handleChoice = (choice: EmergencyChoice) => {
    setSelectedChoice(choice.id);
    setShowResult(true);

    addPoints(choice.impact.points);
    updateHealthScore(choice.impact.healthScore);
    
    if (choice.impact.savings) {
      adjustSavings(choice.impact.savings);
    }

    markModuleComplete('emergency-' + currentScenario?.id);

    if (choice.impact.points > 10) {
      toast.success(`Great decision! +${choice.impact.points} points`);
    } else if (choice.impact.points < 0) {
      toast.error(`Lesson learned. ${choice.impact.points} points`);
    } else {
      toast.info(`Acceptable choice. +${choice.impact.points} points`);
    }
  };

  if (!currentScenario) return null;

  const choices = getChoices(currentScenario, user.savings);
  const canAffordFromSavings = user.savings >= currentScenario.amount;

  return (
    <div className="p-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-xl font-display font-bold text-foreground">Emergency Test</h1>
          <p className="text-sm text-muted-foreground">Handle unexpected expenses</p>
        </div>
        <Button variant="outline" size="icon" onClick={generateScenario}>
          <Shuffle className="w-4 h-4" />
        </Button>
      </div>

      {/* Current Savings */}
      <div className="glass-card rounded-2xl p-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">Available Savings</span>
          </div>
          <span className="text-xl font-display font-bold text-foreground">
            ₹{user.savings.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Scenario Card */}
      <div className="glass-card rounded-2xl p-6 mb-6">
        <div className="text-5xl mb-4">{currentScenario.icon}</div>
        <h2 className="text-xl font-display font-bold text-foreground mb-2">
          {currentScenario.title}
        </h2>
        <p className="text-muted-foreground mb-4">{currentScenario.description}</p>
        <div className="flex items-center justify-between p-3 bg-destructive/10 rounded-xl">
          <span className="text-muted-foreground">Amount Needed</span>
          <span className="text-xl font-display font-bold text-destructive">
            ₹{currentScenario.amount.toLocaleString()}
          </span>
        </div>
        {!canAffordFromSavings && (
          <p className="text-xs text-warning mt-3 flex items-center gap-1">
            <Heart className="w-3 h-3" />
            Your savings won't fully cover this expense
          </p>
        )}
      </div>

      {/* Choices */}
      {!showResult ? (
        <div className="space-y-3">
          <h3 className="font-display font-semibold text-foreground mb-3">What will you do?</h3>
          {choices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => handleChoice(choice)}
              className="w-full p-4 glass-card rounded-2xl text-left hover:bg-card/90 transition-all active:scale-[0.98]"
            >
              <h4 className="font-semibold text-foreground">{choice.label}</h4>
              <p className="text-sm text-muted-foreground">{choice.description}</p>
            </button>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-6 animate-scale-in">
          <h3 className="font-display font-semibold text-foreground mb-4">Result</h3>
          {choices.find(c => c.id === selectedChoice)?.impact.points! > 10 ? (
            <>
              <p className="text-primary text-lg font-semibold mb-2">Great Decision! 🎉</p>
              <p className="text-muted-foreground mb-4">
                You handled the emergency wisely. Building an emergency fund is crucial for financial stability.
              </p>
            </>
          ) : selectedChoice === 'use-savings' && !canAffordFromSavings ? (
            <>
              <p className="text-destructive text-lg font-semibold mb-2">Lesson Learned 📚</p>
              <p className="text-muted-foreground mb-4">
                Your savings weren't enough. This shows why experts recommend having 3-6 months of expenses saved.
              </p>
            </>
          ) : (
            <>
              <p className="text-warning text-lg font-semibold mb-2">Acceptable Choice ✓</p>
              <p className="text-muted-foreground mb-4">
                This works for now, but try to build savings so you can handle emergencies independently.
              </p>
            </>
          )}
          <Button variant="gradient" className="w-full" onClick={generateScenario}>
            Try Another Scenario
          </Button>
        </div>
      )}
    </div>
  );
}
