export interface Transaction {
  transactionId: number;
  amount: number;
  fromAccountId: number | null;
  toAccountId: number | null;
  transactionType: string;
  transactionStatus: string;
  description: string;
}