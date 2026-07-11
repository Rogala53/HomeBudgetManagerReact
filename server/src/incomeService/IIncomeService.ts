import type { Income } from "@exchange/types";
import type { ObjectId, WithId } from "mongodb";

export interface IIncomeService {
    addIncome(income: Income): Promise<void>;
    removeIncome(id: ObjectId): Promise<void>;
    updateIncome(income: WithId<Income>): Promise<void>;
    getIncomes(): Promise<WithId<Income>[]>;
}