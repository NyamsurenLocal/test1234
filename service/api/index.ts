"use client";

import { LoanModel } from "@/types/enums";
import httpService from "..";
export const tokenKey = "token";
export const partnerKey = "partner";
export const langKey = "language";

namespace apiService {
    export const status = (amount: number = 0, merchantId: number = 0) =>
        httpService.get<LoanModel>(`/v1/api/verify/session/status/${amount}/${merchantId}`);
}

export default apiService;
