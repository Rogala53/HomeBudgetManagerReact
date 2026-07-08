import type { Expense } from "@exchange/types";
import { ObjectId } from "mongodb";
export interface IExpenseService {
    addExpense(dto: Expense): Promise<void>;
    removeExpense(id: ObjectId): Promise<void>;
    updateExpense(dto: Expense): Promise<void>;
    getExpenses(): Promise<Expense[]>;
}
//# sourceMappingURL=IExpenseService.d.ts.map