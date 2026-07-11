import type { Expense } from "@exchange/types";
import type { ObjectId, WithId } from "mongodb";
export interface IExpenseService {
    addExpense(expense: Expense): Promise<void>;
    removeExpense(id: ObjectId): Promise<void>;
    updateExpense(expense: WithId<Expense>): Promise<void>;
    getExpenses(): Promise<WithId<Expense>[]>;
}