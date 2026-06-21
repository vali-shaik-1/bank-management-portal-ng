import { LoanType } from "./loan-request-type.model";

export interface LoanRequest {

  loanAmount: number;

  interestRate: number;

  tenureMonths: number;

  loanType: LoanType;
  

}