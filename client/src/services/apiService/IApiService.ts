import type { Expense } from "@exchange/types";
import type { Values } from "../../types";
import type { ObjectId } from "mongodb";

export interface IApiService {
    getValues(): Promise<Values>;
    deleteExpense(_id: ObjectId): Promise<void>;
    updateExpense(expense: Expense): Promise<void>;
}