import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    padding: 16,
  },
  headerTitle: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#0F0F0F',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 0,
    gap: 8,
  },
  cardValueContainer: {
    gap: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  cashOutButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3C83F6',
  },
  cashOutButtonText: {
    color: '#3C83F6',
  },
  topUpButton: {
    flex: 1,
  },
  transactionHistoryContainer: {
    marginTop: 16,
    marginBottom: 8,
  },
  dateHeader: {
    paddingVertical: 12,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#141414',
    borderRadius: 16,
    padding: 16,
    marginBottom: 8,
  },
  transactionDescription: {
    flex: 1,
    marginRight: 12,
  },
  transactionIconContainer: {
    width: 28,
    alignItems: 'center',
    marginRight: 8,
  },
  transactionAmount: {
    minWidth: 90,
    textAlign: 'right',
  },
  stateContainer: {
    padding: 16,
    alignItems: 'center',
  },
});
