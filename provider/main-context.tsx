"use client";

import React, { useState, ReactNode, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { LoanModel } from '@/types/enums';

interface MainContextProps {
    loanModel: LoanModel;
    amount: number;
    merchantId: number;
    setLoanModel: (val: LoanModel) => void;
    setAmount: (val: number) => void;
    setMerchantId: (val: number) => void;
}

const MainContext = React.createContext<MainContextProps>({
    amount: 0,
    merchantId: 0,
    loanModel: { accountNumber: "", firstName: "", minMonth: "", maxMonth: "", fee: "", },
    setLoanModel: () => { },
    setMerchantId: () => { },
    setAmount: () => { },
});

interface MainProviderProps {
    children: ReactNode;
}

export const MainProvider: React.FC<MainProviderProps> = (props) => {
    const [amount, setAmount] = useState<number>(0);
    const [merchantId, setMerchantId] = useState<number>(0);
    const [loanModel, setLoanModel] = useState<LoanModel>({ accountNumber: "", firstName: "", minMonth: "", maxMonth: "", fee: "", });
    const router = useRouter();
    const pathname = usePathname();
    const hasInitialSession = useRef(false);

    useEffect(() => {
        if (!hasInitialSession.current) {
            const segments = pathname?.split("/").filter(Boolean);
            if (segments) {
                console.log(segments);
                const amount = segments[0];
                setAmount(Number(amount));
                setLoanModel({ accountNumber: "", firstName: "", minMonth: "2", maxMonth: "24", fee: "1.9", });
            }
            hasInitialSession.current = true;
        }
    }, []);

    return (
        <MainContext.Provider
            value={{
                amount,
                merchantId,
                loanModel,
                setLoanModel,
                setAmount,
                setMerchantId,
            }}
        >
            {props.children}
        </MainContext.Provider>
    );
};

export default MainContext;
