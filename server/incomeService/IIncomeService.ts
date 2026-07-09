import type { Income } from "@exchange/types";
import { ObjectId } from "mongodb";

export interface IIncomeService {
    addIncome(income: Income): Promise<void>;
    removeIncome(id: ObjectId): Promise<void>;
    updateIncome(id: ObjectId, income: Income): Promise<void>;
    getIncomes(): Promise<Income[]>;
}