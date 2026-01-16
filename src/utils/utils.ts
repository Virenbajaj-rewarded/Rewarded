import { EProgramStrategy, EOfferType, ETransactionType } from '@/enums';
import { IActiveRewardProgram, IProgram, ITransaction } from '@/interfaces';
import { format, isToday, isYesterday, parseISO } from 'date-fns';

export const formatStrategyLabel = (
  program: IActiveRewardProgram | null
): string => {
  if (!program) return 'Rewards currently inactive';
  const { strategy, offerType, percentBack, rewardPercent, spendThreshold } =
    program;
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

export const formatDistance = (distance: number) => {
  return distance ? `${distance} miles from you` : 'Address not available';
};

export const getRemainingBudget = (program: IProgram) => {
  const { strategy, fundedAmount, spentAmount, stopDistributionPoints } =
    program;
  if (!program) return 0;
  switch (strategy) {
    case EProgramStrategy.PERCENT_BACK:
      return fundedAmount - spentAmount;
    case EProgramStrategy.SPEND_TO_EARN:
      return fundedAmount - (spentAmount + stopDistributionPoints);
  }
};

export const getGroupedTransactions = (data: ITransaction[]) => {
  // Group transactions by date
  const grouped = new Map<string, ITransaction[]>();

  data.forEach(transaction => {
    const date = parseISO(transaction.createdAt);
    let dateKey: string;

    if (isToday(date)) {
      dateKey = 'TODAY';
    } else if (isYesterday(date)) {
      dateKey = 'YESTERDAY';
    } else {
      dateKey = format(date, 'MMM d, yyyy').toUpperCase();
    }

    if (!grouped.has(dateKey)) {
      grouped.set(dateKey, []);
    }
    grouped.get(dateKey)!.push(transaction);
  });

  // Preserve backend ordering; just convert to array
  return Array.from(grouped.entries()).map(([dateLabel, transactions]) => ({
    dateLabel,
    transactions,
  }));
};

export const getTransactionDescription = (transaction: ITransaction) => {
  if (transaction.comment) return transaction.comment;
  if (transaction.rewardProgramName)
    return `Rewarded Program ${transaction.rewardProgramName}`;
  if (transaction.type === ETransactionType.REDEEM) return 'Paid on Request';
  if (transaction.type === ETransactionType.EARNED) return 'Balance Top Up';
  if (transaction.type === ETransactionType.PROGRAM_REPLENISHMENT)
    return `Freezed amount`;
  return 'Transaction';
};
