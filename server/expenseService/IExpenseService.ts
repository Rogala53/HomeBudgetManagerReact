import type { Expense } from "@exchange/types";
import { ObjectId } from "mongodb";
export interface IExpenseService {
    addExpense(expense: Expense): Promise<void>;
    removeExpense(id: ObjectId): Promise<void>;
    updateExpense(id: ObjectId, expense: Expense): Promise<void>;
    getExpenses(): Promise<Expense[]>;
}