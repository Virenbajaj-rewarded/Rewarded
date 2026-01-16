import { useProgram } from '@/services/program/useProgram';
import { useMemo, useState } from 'react';
import { EProgramStatus } from '@/enums';
import { IProgram } from '@/interfaces';
import { getRemainingBudget } from '@/utils';
import { useFetchBalanceQuery } from '@/services/user/useUser';

export const useStoppedPrograms = () => {
  const [amount, setAmount] = useState<number | string>(0);
  const [showRenewProgramModal, setShowRenewProgramModal] = useState(false);
  const [programToRenew, setProgramToRenew] = useState<IProgram | null>(null);
  const {
    renewProgram,
    renewProgramLoading,
    withdrawProgram,
    withdrawProgramLoading,
    topUpProgram,
    topUpProgramLoading,
    useFetchProgramsQuery,
  } = useProgram();
  const {
    data,
    isLoading: isFetchProgramsLoading,
    isError: isFetchProgramsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFetchProgramsQuery(EProgramStatus.STOPPED);

  const { data: balance } = useFetchBalanceQuery();

  const [isTopUpModalOpen, setIsTopUpModalOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<IProgram | null>(null);

  const stoppedPrograms = useMemo(
    () => data?.pages.flatMap(page => page.items) || [],
    [data]
  );

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(event.target.value);
  };

  const handleRenewProgram = async (program: IProgram) => {
    const isBudgetAvailable = getRemainingBudget(program) === program.budget;
    if (isBudgetAvailable) {
      await renewProgram(program.id);
    } else {
      setProgramToRenew(program);
      setShowRenewProgramModal(true);
      setAmount(Number(program.budget - getRemainingBudget(program)));
    }
  };

  const topUpAndRenewProgram = async (program: IProgram) => {
    await topUpProgram({ id: program.id, amount: Number(amount) })
      .then(async () => {
        await renewProgram(program.id);
      })
      .then(() => {
        setShowRenewProgramModal(false);
      });
  };

  const handleWithdrawProgram = async (id: string) => {
    await withdrawProgram(id);
  };

  const handleTopUpProgram = (program: IProgram) => {
    setSelectedProgram(program);
    setIsTopUpModalOpen(true);
  };

  const handleTopUp = async (programId: string, amount: number) => {
    await topUpProgram({ id: programId, amount });
  };

  return {
    stoppedPrograms,
    handleRenewProgram,
    renewProgramLoading,
    handleWithdrawProgram,
    withdrawProgramLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchProgramsLoading,
    isFetchProgramsError,
    handleTopUpProgram,
    isTopUpModalOpen,
    setIsTopUpModalOpen,
    selectedProgram,
    handleTopUp,
    topUpProgramLoading,
    topUpAndRenewProgram,
    showRenewProgramModal,
    setShowRenewProgramModal,
    programToRenew,
    setProgramToRenew,
    balance,
    amount,
    handleAmountChange,
  };
};
