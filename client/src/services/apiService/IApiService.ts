import type { Transaction } from "../../types";
import type { Values } from "../../types";

export interface IApiService {
    getValues(): Promise<Values>;
    deleteExpense(_id: string): Promise<void>;
    updateExpense(expense: Transaction): Promise<void>;
    addExpense(expense: Transaction): Promise<void>;
    deleteIncome(_id: string): Promise<void>;
    updateIncome(income: Transaction): Promise<void>;
    addIncome(income: Transaction): Promise<void>;
}