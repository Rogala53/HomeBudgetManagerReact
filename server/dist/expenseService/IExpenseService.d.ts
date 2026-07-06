import type { ExpenseDTO } from "@exchange/types";
import { ObjectId } from "mongodb";
export interface IExpenseService {
    addExpense(dto: ExpenseDTO): Promise<void>;
    removeExpense(id: ObjectId): Promise<void>;
    updateExpense(dto: ExpenseDTO): Promise<void>;
    getExpenses(): Promise<[ExpenseDTO]>;
}
//# sourceMappingURL=IExpenseService.d.ts.map