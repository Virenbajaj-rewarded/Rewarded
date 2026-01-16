import { useMemo, useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { useFetchBalanceQuery, useFetchTransactionHistoryQuery } from '@/services/user/useUser';
import { ITransaction } from '@/interfaces';
import { ETransactionType } from '@/enums';
import { groupTransactionsByDate } from '@/utils';

export const useWallet = () => {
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
    refetch,
    isRefetching,
  } = useFetchTransactionHistoryQuery();

  const transactions = useMemo(() => {
    if (!transactionHistoryData?.pages) return [];
    return transactionHistoryData.pages.flatMap(page => page.items);
  }, [transactionHistoryData]);

  const transactionListItems = useMemo(() => {
    return groupTransactionsByDate(transactions);
  }, [transactions]);

  const isTransactionIncoming = (transaction: ITransaction): boolean => {
    return transaction.type === ETransactionType.EARNED;
  };

  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchBalance();
    }, [refetch, refetchBalance])
  );

  const onRefresh = useCallback(() => {
    setIsManualRefresh(true);
    Promise.all([refetch(), refetchBalance()]).finally(() => {
      setIsManualRefresh(false);
    });
  }, [refetch, refetchBalance]);

  return {
    balance,
    transactionListItems,
    transactions,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
    isTransactionIncoming,
    isBalanceRefetching,
    onRefresh,
    isManualRefresh,
  };
};
