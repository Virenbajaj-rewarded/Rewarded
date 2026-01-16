import { useProgram } from '@/services/program/useProgram';
import { useNavigation } from '@react-navigation/native';
import { Paths } from '@/navigation/paths';
import { useState } from 'react';
import { IProgram } from '@/interfaces';
import { getRemainingBudget } from '@/utils';

export const useProgramDetails = (programId: string) => {
  const [showRenewProgramModal, setShowRenewProgramModal] = useState(false);
  const [programToRenew, setProgramToRenew] = useState<IProgram | null>(null);
  const navigation = useNavigation();
  const {
    activateProgram,
    activateProgramLoading,
    stopProgram,
    stopProgramLoading,
    renewProgram,
    renewProgramLoading,
    withdrawProgram,
    withdrawProgramLoading,
    useFetchProgramQuery,
  } = useProgram();

  const { data: program, isLoading: isLoadingProgram } = useFetchProgramQuery(programId);

  const openRenewProgramModal = () => setShowRenewProgramModal(true);
  const closeRenewProgramModal = () => setShowRenewProgramModal(false);

  const handleActivateProgram = async (id: string) => {
    await activateProgram(id);
    navigation.goBack();
  };

  const handleStopProgram = async (id: string) => {
    await stopProgram(id);
    navigation.goBack();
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
    navigation.goBack();
  };

  const handleEditProgram = () => {
    if (program) {
      navigation.navigate(Paths.EDIT_PROGRAM, { program });
    }
  };

  const handleTopUpProgram = (program: IProgram) => {
    navigation.navigate(Paths.TOP_UP_PROGRAM, { program });
  };

  return {
    handleActivateProgram,
    activateProgramLoading,
    handleStopProgram,
    stopProgramLoading,
    handleRenewProgram,
    renewProgramLoading,
    handleWithdrawProgram,
    withdrawProgramLoading,
    handleEditProgram,
    handleTopUpProgram,
    program,
    isLoadingProgram,
    showRenewProgramModal,
    closeRenewProgramModal,
    navigateToRenewProgram,
  };
};
