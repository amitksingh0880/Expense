import create from 'zustand';


export type Transaction = {
id: string;
date: number;
amount: number;
currency?: string;
merchant?: string;
category?: string;
};


type State = {
transactions: Transaction[];
addTransaction: (t: Transaction) => void;
setTransactions: (t: Transaction[]) => void;
};


export const useStore = create<State>((set) => ({
transactions: [],
addTransaction: (t) => set((s) => ({ transactions: [t, ...s.transactions] })),
setTransactions: (t) => set(() => ({ transactions: t })),
}));