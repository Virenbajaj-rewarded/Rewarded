import { useCallback, useMemo, useState } from 'react';
import { useMerchant } from '@/services/merchant/useMerchant';
import { useFocusEffect } from '@react-navigation/native';

export const useCustomers = () => {
  const [isManualRefresh, setIsManualRefresh] = useState(false);
  const { useFetchCustomersQuery, useFetchCustomerStatsQuery } = useMerchant();
  const {
    data: customersData,
    isLoading: isCustomersLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
  } = useFetchCustomersQuery();

  const {
    data: customerStats,
    refetch: refetchCustomerStats,
    isError: isCustomerStatsError,
  } = useFetchCustomerStatsQuery();

  const customers = useMemo(() => {
    if (!customersData?.pages) return [];
    return customersData.pages.flatMap(page => page.items);
  }, [customersData]);

  useFocusEffect(
    useCallback(() => {
      refetch();
      refetchCustomerStats();
    }, [refetch, refetchCustomerStats])
  );

  const onRefresh = useCallback(() => {
    setIsManualRefresh(true);
    Promise.all([refetch(), refetchCustomerStats()]).finally(() => {
      setIsManualRefresh(false);
    });
  }, [refetch, refetchCustomerStats]);

  return {
    customers,
    isCustomersLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isRefetching,
    customerStats,
    isCustomerStatsError,
    onRefresh,
    isManualRefresh,
  };
};
