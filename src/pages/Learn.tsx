import { useState } from 'react';
import { ArrowLeft, TrendingUp, Shield, Clock, Coins, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAppStore } from '@/store/useAppStore';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { InvestmentOption } from '@/types';

const investments: InvestmentOption[] = [
  {
    id: 'fd',
    name: 'Fixed Deposit',
    shortName: 'FD',
    description: 'Bank deposits with guaranteed returns. Safe and predictable.',
    riskLevel: 'low',
    expectedReturn: '6-7% p.a.',
    minInvestment: 1000,
    icon: '🏦',
  },
  {
    id: 'rd',
    name: 'Recurring Deposit',
    shortName: 'RD',
    description: 'Monthly deposits with fixed returns. Great for building savings habit.',
    riskLevel: 'low',
    expectedReturn: '5-6% p.a.',
    minInvestment: 500,
    icon: '📅',
  },
  {
    id: 'gold',
    name: 'Digital Gold',
    shortName: 'Gold',
    description: 'Investment in gold without physical storage. Hedge against inflation.',
    riskLevel: 'medium',
    expectedReturn: '8-12% p.a.',
    minInvestment: 100,
    icon: '🪙',
  },
  {
    id: 'mf',
    name: 'Mutual Funds',
    shortName: 'MF',
    description: 'Pool of investments managed by professionals. Various risk options.',
    riskLevel: 'medium',
    expectedReturn: '10-15% p.a.',
    minInvestment: 500,
    icon: '📊',
  },
];

export default function Learn() {
  const navigate = useNavigate();
  const { addPoints, markModuleComplete, completedModules } = useAppStore();
  
  const [selectedInvestment, setSelectedInvestment] = useState<InvestmentOption | null>(null);
  const [simulationAmount, setSimulationAmount] = useState(1000);
  const [simulationYears, setSimulationYears] = useState(5);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-primary bg-primary/10';
      case 'medium': return 'text-warning bg-warning/10';
      case 'high': return 'text-destructive bg-destructive/10';
      default: return 'text-muted-foreground';
    }
  };

  const calculateGrowth = (amount: number, years: number, returnRate: string) => {
    const avgReturn = parseFloat(returnRate.split('-')[1] || returnRate) / 100;
    return Math.round(amount * Math.pow(1 + avgReturn, years));
  };

  const handleLearnMore = (investment: InvestmentOption) => {
    setSelectedInvestment(investment);
    if (!completedModules.includes(`learn-${investment.id}`)) {
      addPoints(10);
      markModuleComplete(`learn-${investment.id}`);
      toast.success(`+10 points for learning about ${investment.shortName}!`);
    }
  };

  return (
    <div className="p-4 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">Learn Investing</h1>
          <p className="text-sm text-muted-foreground">Explore investment options</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="glass-card rounded-2xl p-4 mb-4 border border-warning/30">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-warning">Educational Simulation Only</p>
            <p className="text-xs text-muted-foreground mt-1">
              This is a learning tool. No real money is involved. Consult a financial advisor before making real investments.
            </p>
          </div>
        </div>
      </div>

      {!selectedInvestment ? (
        <div className="space-y-3">
          {investments.map((investment) => (
            <button
              key={investment.id}
              onClick={() => handleLearnMore(investment)}
              className="w-full p-4 glass-card rounded-2xl text-left hover:bg-card/90 transition-all active:scale-[0.98]"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{investment.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground">{investment.name}</h3>
                    <span className={cn('text-xs px-2 py-1 rounded-full font-medium', getRiskColor(investment.riskLevel))}>
                      {investment.riskLevel} risk
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{investment.description}</p>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-primary flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      {investment.expectedReturn}
                    </span>
                    <span className="text-muted-foreground flex items-center gap-1">
                      <Coins className="w-3 h-3" />
                      Min ₹{investment.minInvestment}
                    </span>
                  </div>
                </div>
              </div>
              {completedModules.includes(`learn-${investment.id}`) && (
                <div className="mt-2 text-xs text-primary flex items-center gap-1">
                  ✓ Completed
                </div>
              )}
            </button>
          ))}
        </div>
      ) : (
        <div className="animate-scale-in">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setSelectedInvestment(null)}
            className="mb-4"
          >
            ← Back to all options
          </Button>

          <div className="glass-card rounded-2xl p-6 mb-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-5xl">{selectedInvestment.icon}</div>
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  {selectedInvestment.name}
                </h2>
                <span className={cn('text-xs px-2 py-1 rounded-full font-medium', getRiskColor(selectedInvestment.riskLevel))}>
                  {selectedInvestment.riskLevel} risk
                </span>
              </div>
            </div>
            <p className="text-muted-foreground">{selectedInvestment.description}</p>
          </div>

          {/* Simulation */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-display font-semibold text-foreground mb-4">
              Growth Simulator
            </h3>
            
            <div className="mb-4">
              <label className="text-sm text-muted-foreground block mb-2">
                Investment Amount: ₹{simulationAmount.toLocaleString()}
              </label>
              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={simulationAmount}
                onChange={(e) => setSimulationAmount(Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
              />
            </div>

            <div className="mb-6">
              <label className="text-sm text-muted-foreground block mb-2">
                Time Period: {simulationYears} years
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={simulationYears}
                onChange={(e) => setSimulationYears(Number(e.target.value))}
                className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
              />
            </div>

            <div className="p-4 bg-primary/10 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-muted-foreground">Projected Value</span>
                <span className="text-2xl font-display font-bold text-primary">
                  ₹{calculateGrowth(simulationAmount, simulationYears, selectedInvestment.expectedReturn).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Potential Gain</span>
                <span className="text-success">
                  +₹{(calculateGrowth(simulationAmount, simulationYears, selectedInvestment.expectedReturn) - simulationAmount).toLocaleString()}
                </span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mt-4 text-center">
              * Returns are hypothetical and based on historical averages. Actual returns may vary.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
