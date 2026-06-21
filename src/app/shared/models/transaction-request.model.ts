export interface TransactionRequest {

  amount: number;

  fromAccountId: number;

  toAccountId: number;

  transactionType:
    | 'DEPOSIT'
    | 'WITHDRAWAL'
    | 'TRANSFER';

  description: string;

}