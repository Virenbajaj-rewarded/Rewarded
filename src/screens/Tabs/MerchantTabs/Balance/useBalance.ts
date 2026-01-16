import { useFetchBalanceQuery } from '@/services/user/useUser';
import { useFetchMerchantTransactionHistoryQuery } from '@/services/merchant/useMerchant';
import { useMemo, useState } from 'react';
import { groupTransactionsByDate } from '@/utils';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

export const useBalance = () => {
  const [isManualRefresh, setIsManualRefresh] = useState(false);
  const {
    data: balance,
    isRefetching: isBalanceRefetching,
    refetch: refetchBalance,
  } = useFetchBalanceQuery();
  const {
    data: transactionHistoryData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch: refetchTransactions,
    isRefetching: isTransactionsRefetching,
  } = useFetchMerchantTransactionHistoryQuery();

  useFocusEffect(
    useCallback(() => {
      refetchTransactions();
      refetchBalance();
    }, [refetchTransactions, refetchBalance])
  );

  const transactions = useMemo(() => {
    if (!transactionHistoryData?.pages) return [];
    return transactionHistoryData.pages.flatMap(page => page.items);
  }, [transactionHistoryData]);

  const transactionListItems = useMemo(() => groupTransactionsByDate(transactions), [transactions]);

  const onRefresh = useCallback(() => {
    setIsManualRefresh(true);
    Promise.all([refetchBalance(), refetchTransactions()]).finally(() => {
      setIsManualRefresh(false);
    });
  }, [refetchBalance, refetchTransactions]);

  return {
    balance,
    isBalanceRefetching,
    refetchBalance,
    transactionHistoryData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetchTransactions,
    isTransactionsRefetching,
    transactionListItems,
    onRefresh,
    isManualRefresh,
  };
};
