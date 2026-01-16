import { useBalance } from './useBalance';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

const Balance = () => {
  const { balance, isBalanceLoading } = useBalance();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-white">Balance</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-[#0C1A31] border-none p-6 flex items-center">
          <div className="flex items-center justify-between w-full">
            <h3 className="text-sm font-medium text-[#D8E6FD]">
              Budget Points
            </h3>
            {isBalanceLoading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <p className="text-3xl font-medium text-white">
                {balance?.budgetPoints?.toFixed(2) || '0.00'}
              </p>
            )}
          </div>
        </Card>

        <Card className="bg-[#141414] border-none p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <h3 className="text-sm text-[#8C8C8C]">CAD Point Balance</h3>
              {isBalanceLoading ? (
                <Skeleton className="h-8 w-32" />
              ) : (
                <p className="text-3xl font-medium text-white">
                  {balance?.points?.toLocaleString() || '0'}
                </p>
              )}
            </div>
            <div className="flex gap-4 flex-shrink-0 items-start justify-start">
              <Button variant="outline" size="sm">
                Cash Out
              </Button>
              <Button size="sm">Top Up</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Balance;
