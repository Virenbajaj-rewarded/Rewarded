import { EProgramStrategy, EOfferType, ETransactionType } from '@/enums';
import { IActiveRewardProgram, IProgram, ITransaction } from '@/interfaces';
import { TransactionListItem } from '@/types';
import { format, isToday, isYesterday, parseISO, startOfDay } from 'date-fns';

export function safeJsonParse(str: string) {
  try {
    return JSON.parse(str);
  } catch (e) {
    console.warn('⚠️ Invalid JSON:', str);
    return null;
  }
}

export function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function formatCurrency(value: number) {
  return value != null ? `CAD ${value.toFixed(2)}` : 'N/A';
}

export const formatStrategyLabel = (program: IActiveRewardProgram | null): string => {
  if (!program) return 'Rewards currently inactive';
  const { strategy, offerType, percentBack, rewardPercent, spendThreshold } = program;
  if (strategy === EProgramStrategy.PERCENT_BACK) {
    if (offerType === EOfferType.POINTS_CASHBACK) {
      return `${percentBack || 0}% Instant Cashback`;
    } else {
      return `${percentBack || 0} Points Instant Cashback`;
    }
  } else if (strategy === EProgramStrategy.SPEND_TO_EARN) {
    if (offerType === EOfferType.POINTS_CASHBACK) {
      return `Spend CAD ${spendThreshold || 0} get ${rewardPercent || 0}% Cashback`;
    } else {
      return `Spend CAD ${spendThreshold || 0} get ${rewardPercent || 0} Points`;
    }
  }
  return 'Rewards currently inactive';
};

export const getRemainingBudget = (program: IProgram) => {
  const { strategy, fundedAmount, spentAmount, stopDistributionPoints } = program;
  if (!program) return 0;
  switch (strategy) {
    case EProgramStrategy.PERCENT_BACK:
      return fundedAmount - spentAmount;
    case EProgramStrategy.SPEND_TO_EARN:
      return fundedAmount - (spentAmount + stopDistributionPoints);
  }
};

export const formatTransactionDate = (dateString: string): string => {
  const date = parseISO(dateString);

  if (isToday(date)) {
    return 'TODAY';
  } else if (isYesterday(date)) {
    return 'YESTERDAY';
  } else {
    const formatted = format(date, 'MMM d, yyyy');
    return formatted.replace(/^[A-Za-z]+/, month => month.toUpperCase());
  }
};

export const groupTransactionsByDate = (transactions: ITransaction[]): TransactionListItem[] => {
  const result: TransactionListItem[] = [];
  const seenDates = new Set<string>();

  transactions.forEach(transaction => {
    const date = parseISO(transaction.createdAt);
    const dateKey = format(startOfDay(date), 'yyyy-MM-dd');

    // Add date header only when we encounter a new date (preserving backend order)
    if (!seenDates.has(dateKey)) {
      seenDates.add(dateKey);
      const formattedDate = formatTransactionDate(transaction.createdAt);
      result.push({ type: 'date', date: dateKey, formattedDate });
    }

    result.push({ type: 'transaction', transaction });
  });

  return result;
};

export const getTransactionDescription = (transaction: ITransaction) => {
  if (transaction.comment) return transaction.comment;
  if (transaction.rewardProgramName) return `Rewarded Program ${transaction.rewardProgramName}`;
  if (transaction.type === ETransactionType.REDEEM) return 'Paid on Request';
  if (transaction.type === ETransactionType.EARNED) return 'Balance Top Up';
  if (transaction.type === ETransactionType.PROGRAM_REPLENISHMENT) return `Freezed amount`;
  return 'Transaction';
};
