import type { IncomeDTO } from "@exchange/types";
import { ObjectId } from "mongodb";
export interface IIncomeService {
    addIncome(dto: IncomeDTO): Promise<void>;
    removeIncome(id: ObjectId): Promise<void>;
    updateIncome(dto: IncomeDTO): Promise<void>;
    getIncomes(): Promise<[IncomeDTO]>;
}
//# sourceMappingURL=IIncomeService.d.ts.map