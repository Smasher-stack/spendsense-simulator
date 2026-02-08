import { WelcomeHeader } from '@/components/home/WelcomeHeader';
import { BudgetDisplay } from '@/components/home/BudgetDisplay';
import { LevelCard } from '@/components/home/LevelCard';
import { HealthCards } from '@/components/home/HealthCards';
import { QuickActions } from '@/components/home/QuickActions';

export default function Home() {
  return (
    <div className="pb-4">
      <WelcomeHeader />
      <BudgetDisplay />
      <LevelCard />
      <HealthCards />
      <QuickActions />
    </div>
  );
}
