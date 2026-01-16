import { useFormik } from 'formik';
import { renewProgramValidationSchema } from './RenewProgram.validation';
import { useProgram } from '@/services/program/useProgram';
import { RootScreenProps } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { useEffect } from 'react';
import { useFetchBalanceQuery } from '@/services/user/useUser';
import { getRemainingBudget } from '@/utils';

export const useRenewProgram = ({ navigation, route }: RootScreenProps<Paths.RENEW_PROGRAM>) => {
  const program = route.params.program;
  const { topUpProgram, topUpProgramLoading, renewProgram, renewProgramLoading } = useProgram();
  const { data: balance } = useFetchBalanceQuery();

  const budgetToTopUp = (program.budget - getRemainingBudget(program)).toFixed(2);

  useEffect(() => {
    if (program) {
      navigation.setOptions({
        headerTitle: `Renew ${program.name}`,
      });
    }
  }, [program, navigation]);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleRenewProgram = async (values: { amount: string }) => {
    const amount = Number(values.amount);
    await topUpProgram({ id: program.id, amount })
      .then(() => {
        renewProgram(program.id);
      })
      .then(() => {
        navigation.goBack();
      });
  };

  const formik = useFormik({
    initialValues: {
      amount: budgetToTopUp.toString(),
    },
    validationSchema: renewProgramValidationSchema,
    onSubmit: handleRenewProgram,
  });

  return {
    formik,
    topUpProgramLoading,
    renewProgramLoading,
    handleRenewProgram,
    handleGoBack,
    balance,
  };
};
