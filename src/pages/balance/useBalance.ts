import { useFetchBalanceQuery } from '@/services/user/useUser';

export const useBalance = () => {
  const { data: balance, isLoading: isBalanceLoading } = useFetchBalanceQuery();

  return {
    balance,
    isBalanceLoading,
  };
};
