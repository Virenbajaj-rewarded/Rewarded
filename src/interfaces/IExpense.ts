import { EIndustry } from '@/enums';

export interface IExpense {
  businessName: string;
  storeType: EIndustry;
  logoUrl: string;
  amount: number;
  points: number;
}
