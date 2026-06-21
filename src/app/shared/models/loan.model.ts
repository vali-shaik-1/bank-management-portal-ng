export interface Loan {

  loanId: number;

  userId: number;

  userEmail: string;

  loanType: string;

  loanAmount: number;

  interestRate: number;

  tenureMonths: number;

  status: string;

  appliedDate: string;

  approvedDate: string | null;

}