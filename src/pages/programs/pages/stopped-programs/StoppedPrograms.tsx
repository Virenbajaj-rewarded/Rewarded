import { ProgramsStatistic } from '../../components/ProgramsStatistic';
import { ProgramItem } from '../../components/ProgramItem';
import { CreateProgramButton } from '../../components/CreateProgramButton';
import { TopUpModal } from '../../components/TopUpModal';
import { useStoppedPrograms } from './useStoppedPrograms';
import { Button } from '@/components/ui/button';
import { EProgramStatus } from '@/enums';
import { IProgram } from '@/interfaces';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import WalletIcon from '@/assets/wallet.svg?react';

const StoppedPrograms = () => {
  const {
    stoppedPrograms,
    handleRenewProgram,
    renewProgramLoading,
    handleWithdrawProgram,
    withdrawProgramLoading,
    isFetchProgramsLoading,
    isFetchProgramsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    handleTopUpProgram,
    isTopUpModalOpen,
    setIsTopUpModalOpen,
    selectedProgram,
    handleTopUp,
    topUpProgramLoading,
    showRenewProgramModal,
    setShowRenewProgramModal,
    programToRenew,
    topUpAndRenewProgram,
    balance,
    amount,
    handleAmountChange,
  } = useStoppedPrograms();
  console.log(balance);

  if (isFetchProgramsLoading) {
    return <div>Loading...</div>;
  }

  if (isFetchProgramsError) {
    return <div>Error fetching programs</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Stopped Programs</h1>
        <CreateProgramButton />
      </div>
      <ProgramsStatistic />
      {stoppedPrograms.length > 0 ? (
        <>
          <div className="grid lg:grid-cols-2 md:grid-cols-1 gap-4">
            {stoppedPrograms.map(program => (
              <ProgramItem
                key={program.id}
                program={
                  program as IProgram & { status: EProgramStatus.STOPPED }
                }
                handleRenewProgram={handleRenewProgram}
                renewProgramLoading={renewProgramLoading}
                handleWithdrawProgram={handleWithdrawProgram}
                withdrawProgramLoading={withdrawProgramLoading}
                handleTopUpProgram={handleTopUpProgram}
              />
            ))}
          </div>
          {hasNextPage && (
            <div className="flex justify-center mt-6">
              <Button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                variant="outline"
              >
                {isFetchingNextPage ? 'Loading...' : 'Load More'}
              </Button>
            </div>
          )}
        </>
      ) : (
        <div className="text-center text-gray-500">No stopped programs</div>
      )}
      <TopUpModal
        open={isTopUpModalOpen}
        onOpenChange={setIsTopUpModalOpen}
        program={selectedProgram}
        onTopUp={handleTopUp}
        isLoading={topUpProgramLoading}
      />
      <Dialog
        open={showRenewProgramModal}
        onOpenChange={setShowRenewProgramModal}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Renew {programToRenew?.name}?</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            You need to add funds before you can renew this program. Please
            enter the amount to fund your program.
          </DialogDescription>

          <div className="flex flex-col items-center gap-6 py-4">
            {balance.points && (
              <div className="flex items-center gap-2 px-4 py-2 bg-[#0C1A31] text-[#639CF8] rounded-md text-sm font-medium">
                <WalletIcon className="h-4 w-4" />
                CAD {Number(balance.points).toFixed(2)} points
              </div>
            )}

            <div className="w-full [&>div]:gap-0 [&_input[type='number']]:appearance-none [&_input[type='number']::-webkit-inner-spin-button]:appearance-none [&_input[type='number']::-webkit-outer-spin-button]:appearance-none [&_input[type='number']]:[-moz-appearance:textfield] [&_input:focus-visible]:!ring-0 [&_input:focus-visible]:!ring-transparent">
              <Input
                value={amount?.toString()}
                onChange={handleAmountChange}
                placeholder={'0'}
                className="!h-auto !text-center !text-6xl !font-semibold !bg-transparent !text-white !outline-none !border-none !shadow-none !ring-0 !focus-visible:ring-0 !focus-visible:ring-transparent !focus-visible:ring-offset-0 !focus-visible:border-none !focus-visible:outline-none !focus:ring-0 !focus:border-none !focus:outline-none !px-0 !py-0 placeholder:!text-[#BFBFBF]/50"
                autoFocus
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              onClick={() => setShowRenewProgramModal(false)}
              className="w-full border-none"
              variant="outline"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => topUpAndRenewProgram(programToRenew)}
              disabled={
                topUpProgramLoading || !Number(amount) || Number(amount) <= 0
              }
              className="w-full bg-[#3C83F6] text-white hover:bg-[#3C83F6]/80"
            >
              {topUpProgramLoading ? 'Renewing...' : 'Renew Program'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default StoppedPrograms;
