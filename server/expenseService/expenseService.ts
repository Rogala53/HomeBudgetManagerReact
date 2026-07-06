import type { ExpenseDTO } from "@exchange/types";
import type { IExpenseService } from "./IExpenseService.js";
import { Collection, ObjectId } from "mongodb";
export class ExpenseService implements IExpenseService {
    constructor(private expenseCollection: Collection) {}
    async addExpense(dto: ExpenseDTO): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async removeExpense(id: ObjectId): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async updateExpense(dto: ExpenseDTO): Promise<void> {
        throw new Error("Method not implemented.");
    }
    async getExpenses(): Promise<[ExpenseDTO]> {
        await this.expenseCollection.find();
    }

    
}