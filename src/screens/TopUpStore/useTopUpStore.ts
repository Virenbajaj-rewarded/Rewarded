import { useFormik } from 'formik';
import { topUpStoreValidationSchema } from './TopUpStore.validation';
import { useLedger } from '@/services/ledger/useLedger';
import { RootScreenProps } from '@/navigation/types';
import { Paths } from '@/navigation/paths';
import { useFetchBalanceQuery } from '@/services/user/useUser';
import { useMyStores } from '@/services/stores/useStores';

export const useTopUpStore = ({ navigation, route }: RootScreenProps<Paths.TOP_UP_STORE>) => {
  const userId = route.params.userId;
  const storeBusinessCode = route.params.storeBusinessCode;
  const { creditPoint, creditPointLoading, creditPointSuccess } = useLedger();
  const { data: balance } = useFetchBalanceQuery();
  const { useFetchStoreQuery } = useMyStores();
  const { refetch: refetchStore } = useFetchStoreQuery(storeBusinessCode);

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleTopUpStore = async (values: { points: string }) => {
    const points = Number(values.points);
    await creditPoint({ toUserId: userId, points }).then(async () => await refetchStore());
  };

  const formik = useFormik({
    initialValues: {
      points: '',
    },
    validationSchema: topUpStoreValidationSchema(balance?.points),
    onSubmit: handleTopUpStore,
  });

  return {
    formik,
    creditPointLoading,
    creditPointSuccess,
    handleGoBack,
    balance,
  };
};
