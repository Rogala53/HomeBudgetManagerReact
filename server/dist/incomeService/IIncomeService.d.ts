import type { Income } from "@exchange/types";
import { ObjectId } from "mongodb";
export interface IIncomeService {
    addIncome(dto: Income): Promise<void>;
    removeIncome(id: ObjectId): Promise<void>;
    updateIncome(dto: Income): Promise<void>;
    getIncomes(): Promise<Income[]>;
}
//# sourceMappingURL=IIncomeService.d.ts.map