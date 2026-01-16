import { useProgram } from '@/services/program/useProgram';
import { useMemo, useCallback, useState } from 'react';
import { EProgramStatus, EProgramStatusDisplayNames } from '@/enums';
import { IProgram } from '@/interfaces';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Paths } from '@/navigation/paths';
import { getRemainingBudget } from '@/utils/helpers';

export const usePrograms = (activeTabName: EProgramStatusDisplayNames) => {
  const [isManualRefresh, setIsManualRefresh] = useState(false);
  const [showRenewProgramModal, setShowRenewProgramModal] = useState(false);
  const [programToRenew, setProgramToRenew] = useState<IProgram | null>(null);
  const navigation = useNavigation();
  const {
    stopProgram,
    stopProgramLoading,
    useFetchProgramsQuery,
    activateProgram,
    activateProgramLoading,
    renewProgram,
    renewProgramLoading,
    withdrawProgram,
    withdrawProgramLoading,
  } = useProgram();

  const {
    data,
    isLoading: isFetchProgramsLoading,
    isError: isFetchProgramsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useFetchProgramsQuery(
    EProgramStatus[activeTabName.toUpperCase() as keyof typeof EProgramStatus]
  );

  const programs = useMemo(() => data?.pages.flatMap(page => page.items) ?? [], [data]);

  useFocusEffect(
    useCallback(() => {
      refetch();
    }, [refetch])
  );
  const openRenewProgramModal = () => setShowRenewProgramModal(true);
  const closeRenewProgramModal = () => setShowRenewProgramModal(false);

  const onRefresh = useCallback(() => {
    setIsManualRefresh(true);
    Promise.all([refetch()]).finally(() => {
      setIsManualRefresh(false);
    });
  }, [refetch]);

  const handleStopProgram = async (id: string) => {
    await stopProgram(id);
  };

  const handleActivateProgram = async (id: string) => {
    await activateProgram(id);
  };

  const handleTopUpProgram = (program: IProgram) => {
    navigation.navigate(Paths.TOP_UP_PROGRAM, { program });
  };

  const handleRenewProgram = async (program: IProgram) => {
    const isBudgetAvailable = getRemainingBudget(program) === program.budget;
    if (isBudgetAvailable) {
      await renewProgram(program.id);
    } else {
      setProgramToRenew(program);
      openRenewProgramModal();
    }
  };

  const navigateToRenewProgram = () => {
    closeRenewProgramModal();
    navigation.navigate(Paths.RENEW_PROGRAM, { program: programToRenew as IProgram });
  };

  const handleWithdrawProgram = async (id: string) => {
    await withdrawProgram(id);
  };

  return {
    programs,
    handleStopProgram,
    stopProgramLoading,
    handleActivateProgram,
    activateProgramLoading,
    handleRenewProgram,
    renewProgramLoading,
    handleWithdrawProgram,
    withdrawProgramLoading,
    isFetchProgramsLoading,
    isFetchProgramsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
    handleTopUpProgram,
    onRefresh,
    isManualRefresh,
    showRenewProgramModal,
    closeRenewProgramModal,
    navigateToRenewProgram,
  };
};
