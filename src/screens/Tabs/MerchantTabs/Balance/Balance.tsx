import { ActivityIndicator, RefreshControl, View } from 'react-native';
import { useMemo } from 'react';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { PrimaryButton, Typography } from '@/components';
import { MerchantTabCombinedScreenProps } from '@/navigation/types.ts';
import { MerchantTabPaths } from '@/navigation/paths.ts';
import IconByVariant from '@/components/atoms/IconByVariant';
import { styles } from './Balance.styles';
import { useBalance } from './useBalance';
import { TransactionListItem } from '@/types';
import { formatCurrency, getTransactionDescription } from '@/utils';
import { ITransaction } from '@/interfaces';
import { ETransactionType } from '@/enums';
export default function Balance({}: MerchantTabCombinedScreenProps<MerchantTabPaths.BALANCE>) {
  const {
    balance,
    isBalanceRefetching,
    transactionListItems,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isTransactionsRefetching,
    onRefresh,
    isManualRefresh,
  } = useBalance();

  const renderItem = ({ item }: ListRenderItemInfo<TransactionListItem>) => {
    if (item.type === 'date') {
      return (
        <View style={styles.dateHeader}>
          <Typography fontVariant="regular" fontSize={12} color="#595959">
            {item.formattedDate}
          </Typography>
        </View>
      );
    }

    const transaction = item.transaction;
    if (!transaction) return null;

    const amount = Math.abs(transaction.points);

    const getTransactionIcon = (transaction: ITransaction) => {
      switch (transaction.type) {
        case ETransactionType.EARNED:
          return <IconByVariant path="incoming" width={20} height={20} color="#73D13D" />;
        case ETransactionType.REFUND:
          return <IconByVariant path="incoming" width={20} height={20} color="#73D13D" />;
        case ETransactionType.REDEEM:
          return <IconByVariant path="outgoing" width={20} height={20} color="#F5222D" />;
        case ETransactionType.PROGRAM_REPLENISHMENT:
          return <IconByVariant path="freezed" width={20} height={20} />;
      }
    };

    return (
      <View style={styles.transactionItem}>
        <Typography
          fontVariant="regular"
          fontSize={16}
          color="#BFBFBF"
          numberOfLines={1}
          ellipsizeMode="tail"
          style={styles.transactionDescription}
        >
          {getTransactionDescription(transaction)}
        </Typography>
        <View style={styles.transactionIconContainer}>{getTransactionIcon(transaction)}</View>
        <Typography
          fontVariant="bold"
          fontSize={16}
          color="#FFFFFF"
          style={styles.transactionAmount}
        >
          {transaction.type === ETransactionType.EARNED ||
          transaction.type === ETransactionType.REFUND
            ? formatCurrency(amount)
            : `-${formatCurrency(amount)}`}
        </Typography>
      </View>
    );
  };

  const keyExtractor = (item: TransactionListItem, index: number) => {
    if (item.type === 'date') return `date-${item.date}`;
    return `transaction-${item.transaction?.id || index}`;
  };

  const ListHeaderComponent = useMemo(
    () => (
      <>
        <View style={styles.card}>
          <Typography fontVariant="regular" fontSize={14} color="#8C8C8C">
            Budget Points
          </Typography>

          <Typography fontVariant="bold" fontSize={30} color="#FFFFFF">
            {balance?.budgetPoints ?? 0}
          </Typography>
        </View>

        <View style={styles.card}>
          <View style={styles.cardValueContainer}>
            <Typography fontVariant="regular" fontSize={14} color="#8C8C8C">
              CAD Point Balance
            </Typography>

            <Typography fontVariant="bold" fontSize={30} color="#FFFFFF">
              {balance?.points ?? 0}
            </Typography>
          </View>

          <View style={styles.actionsRow}>
            <PrimaryButton
              style={styles.cashOutButton}
              textStyle={styles.cashOutButtonText}
              label="Cash Out"
              onPress={() => {}}
            />
            <PrimaryButton style={styles.topUpButton} label="Top Up" onPress={() => {}} />
          </View>
        </View>

        <View style={styles.transactionHistoryContainer}>
          <Typography fontVariant="bold" fontSize={20} color="#FFFFFF">
            Transaction history
          </Typography>
        </View>
      </>
    ),
    [balance]
  );

  const ListEmptyComponent = useMemo(
    () => (
      <View style={styles.stateContainer}>
        <Typography fontVariant="regular" fontSize={16} color="#666666">
          No transactions found
        </Typography>
      </View>
    ),
    []
  );

  const ListFooterComponent = useMemo(
    () =>
      isFetchingNextPage ? (
        <View style={styles.stateContainer}>
          <ActivityIndicator color="#3c83f6" />
        </View>
      ) : null,
    [isFetchingNextPage]
  );

  return (
    <FlashList<TransactionListItem>
      data={transactionListItems}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={ListHeaderComponent}
      ListEmptyComponent={ListEmptyComponent}
      ListFooterComponent={ListFooterComponent}
      showsVerticalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage && fetchNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.3}
      refreshControl={
        <RefreshControl
          refreshing={isManualRefresh && (isTransactionsRefetching || isBalanceRefetching)}
          onRefresh={onRefresh}
          colors={['#3c83f6']}
          tintColor="#3c83f6"
        />
      }
    />
  );
}
