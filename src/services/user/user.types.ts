import { EIndustry, ERole } from '@/enums';
import { ITransaction, IExpense } from '@/interfaces';

export interface IGetUserResponse {
  id: string;
  fullName: string;
  email: string;
  role: ERole;
  phone: string;
  isEmailConfirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IGetTransactionHistoryResponse {
  items: ITransaction[];
  page: number;
  limit: number;
  total: number;
}

export interface IGetBalanceResponse {
  points: number;
  budgetPoints?: number;
}

export interface ISpendingByIndustry {
  industry: EIndustry;
  amount: number;
}
