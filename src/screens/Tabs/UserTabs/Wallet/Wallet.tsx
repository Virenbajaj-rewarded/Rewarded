import { ActivityIndicator, View, RefreshControl } from 'react-native';
import { FlashList, ListRenderItemInfo } from '@shopify/flash-list';
import { UserTabCombinedScreenProps } from '@/navigation/types.ts';
import { UserTabPaths } from '@/navigation/paths.ts';

import IconByVariant from '@/components/atoms/IconByVariant';
import { PrimaryButton, Typography } from '@/components';
import { styles } from './Wallet.styles';
import { useWallet } from './useWallet';
import { TransactionListItem } from '@/types';
import { useMemo } from 'react';
import { formatCurrency, getTransactionDescription } from '@/utils';

export default function Wallet({}: UserTabCombinedScreenProps<UserTabPaths.WALLET>) {
  const {
    transactionListItems,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching: isRefetchingTransactions,
    isTransactionIncoming,
    isBalanceRefetching,
    balance,
    onRefresh,
    isManualRefresh,
  } = useWallet();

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

    const isIncoming = isTransactionIncoming(transaction);
    const amount = Math.abs(transaction.points);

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
        <View style={styles.transactionIconContainer}>
          {isIncoming ? (
            <IconByVariant path="incoming" width={20} height={20} color="#73D13D" />
          ) : (
            <IconByVariant path="outgoing" width={20} height={20} color="#F5222D" />
          )}
        </View>
        <Typography
          fontVariant="bold"
          fontSize={16}
          color={'#FFFFFF'}
          style={styles.transactionAmount}
        >
          {isIncoming ? formatCurrency(amount) : `-${formatCurrency(amount)}`}
        </Typography>
      </View>
    );
  };

  const keyExtractor = (item: TransactionListItem, index: number) => {
    if (item.type === 'date') {
      return `date-${item.date}`;
    }
    return `transaction-${item.transaction?.id || index}`;
  };

  const ListHeaderComponent = useMemo(
    () => (
      <>
        <View style={styles.cadPointsContainer}>
          <Typography fontVariant="regular" fontSize={14} color="#8C8C8C">
            Available CAD Points
          </Typography>

          <Typography fontVariant="bold" fontSize={30} color="#FFFFFF">
            {balance?.points || 0}
          </Typography>

          <PrimaryButton label="Top Up" onPress={() => {}} />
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
          <ActivityIndicator color={'#3c83f6'} />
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
          refreshing={isManualRefresh && (isRefetchingTransactions || isBalanceRefetching)}
          onRefresh={onRefresh}
          colors={['#3c83f6']}
          tintColor={'#3c83f6'}
        />
      }
    />
  );
}
