export interface LoanModel {
  accountNumber: string;
  firstName: string;
  minMonth: string;
  maxMonth: string;
  fee: string;
}

export enum HttpMethod {
  GET = "GET",
  POST = "POST",
  PUT = "PUT",
  DELETE = "DELETE",
}

export interface BaseResponse<T> {
  code: number;
  info: string;
  message: string;
  result: T;
}
