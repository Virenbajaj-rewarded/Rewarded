import { useWallet } from './useWallet';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import IncomingIcon from '@/assets/incoming.svg?react';
import OutgoingIcon from '@/assets/outgoing.svg?react';
import { getTransactionDescription } from '@/utils';
import QrCodeIcon from '@/assets/qr.svg?react';
import { QRModal } from '@/pages/store-profile/QRModal';
import { ERole } from '@/enums';

const Wallet = () => {
  const {
    groupedTransactions,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    formatTransactionTime,
    formatTransactionAmount,
    isIncoming,
    profileId,
    isQRModalOpen,
    setIsQRModalOpen,
    balance,
    isBalanceLoading,
  } = useWallet();

  if (isError) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Transaction history
          </h1>
        </div>
        <div className="text-destructive">
          Failed to load transaction history
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Wallet</h1>
        <Button
          onClick={() => setIsQRModalOpen(true)}
          className="bg-[#3C83F6] hover:bg-[#3C83F6]/90"
        >
          <QrCodeIcon className="h-4 w-4  text-[#3C83F6]" />
          My QR
        </Button>
      </div>

      <Card className="bg-[#141414] border-none p-6 flex items-center">
        <div className="flex items-center justify-between w-full">
          <div className="space-y-2">
            <h3 className="text-sm text-[#8c8c8c]">Available Points</h3>
            {isBalanceLoading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              <p className="text-3xl font-medium text-white">
                {balance?.points?.toLocaleString() || '0'}
              </p>
            )}
          </div>
          <Button size="sm" className="bg-[#3C83F6] hover:bg-[#3C83F6]/90">
            Top Up
          </Button>
        </div>
      </Card>

      <div className="pt-10">
        <h1 className="text-2xl font-bold text-foreground">
          Transaction history
        </h1>
      </div>

      {isLoading ? (
        <div className="space-y-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="space-y-4">
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-20 w-full" />
            </div>
          ))}
        </div>
      ) : groupedTransactions.length === 0 ? (
        <div className="text-muted-foreground">No transactions found</div>
      ) : (
        <div className="space-y-6">
          {groupedTransactions.map(group => (
            <Card
              key={group.dateLabel}
              className="space-y-4 bg-[#141414] p-4 border-none"
            >
              <h2 className="font-semibold text-sm text-[#595959]">
                {group.dateLabel}
              </h2>
              <div className="space-y-3">
                {group.transactions.map(transaction => {
                  const incoming = isIncoming(transaction);
                  return (
                    <Card
                      key={transaction.id}
                      className="bg-[#1f1f1f] border-none p-4"
                    >
                      <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[1fr_0.8fr_0.3fr_0.9fr] sm:items-center sm:gap-4">
                        <p className="text-[#BFBFBF] font-regular text-sm truncate sm:col-span-1">
                          {getTransactionDescription(transaction)}
                        </p>
                        <p className="text-[#BFBFBF] font-regular text-sm w-full sm:text-center">
                          {formatTransactionTime(transaction.createdAt)}
                        </p>
                        <div className="flex justify-start sm:justify-center w-full">
                          {incoming ? (
                            <IncomingIcon className="w-5 h-5" />
                          ) : (
                            <OutgoingIcon className="w-5 h-5" />
                          )}
                        </div>
                        <div className="text-left sm:text-right w-full">
                          <p className="font-semibold text-white">
                            {formatTransactionAmount(transaction.points)}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </Card>
          ))}
          {hasNextPage && (
            <div className="flex justify-center">
              <Button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                variant="outline"
              >
                {isFetchingNextPage ? 'Loading...' : 'Load More'}
              </Button>
            </div>
          )}
        </div>
      )}
      <QRModal
        open={isQRModalOpen}
        onOpenChange={setIsQRModalOpen}
        value={{
          value: profileId,
          type: 'customer_profile',
          role: ERole.MERCHANT,
        }}
        showText={false}
      />
    </div>
  );
};

export default Wallet;
