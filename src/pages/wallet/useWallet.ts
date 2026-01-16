import { format, isToday, isYesterday, parseISO } from 'date-fns';
import {
  useFetchTransactionHistoryQuery,
  useFetchBalanceQuery,
} from '@/services/user/useUser';
import { ITransaction } from '@/interfaces';
import { ETransactionType } from '@/enums';
import { getGroupedTransactions } from '@/utils';
import { useState } from 'react';
import { useUser } from '@/services/user/useUser';

export const useWallet = () => {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const { useFetchProfileQuery } = useUser();
  const { data: profile } = useFetchProfileQuery();
  const {
    data: transactionHistory,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFetchTransactionHistoryQuery();
  const { data: balance, isLoading: isBalanceLoading } = useFetchBalanceQuery();

  const pages = transactionHistory?.pages ?? [];

  // Flatten all transactions from all pages
  const allTransactions = pages.flatMap(page => page.items || []);
  const groupedTransactions = getGroupedTransactions(allTransactions);

  const formatTransactionTime = (dateString: string): string => {
    return format(parseISO(dateString), 'h:mm a');
  };

  const formatTransactionAmount = (points: number): string => {
    const amount = Math.abs(points);
    if (points < 0) {
      return `-${amount.toFixed(2)} CAD`;
    }
    return `${amount.toFixed(2)} CAD`;
  };

  const isIncoming = (transaction: ITransaction): boolean => {
    return transaction.type === ETransactionType.EARNED;
  };

  return {
    groupedTransactions,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    formatTransactionTime,
    formatTransactionAmount,
    isIncoming,
    profileId: profile?.id,
    isQRModalOpen,
    setIsQRModalOpen,
    balance,
    isBalanceLoading,
  };
};
