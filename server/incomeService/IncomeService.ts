import type { Income } from "@exchange/types";
import { ObjectId, Collection, Double } from "mongodb";
import type { IIncomeService } from "./IIncomeService.js";

export class IncomeService implements IIncomeService {
    constructor(private readonly incomeCollection: Collection) {}
    async addIncome(income: Income): Promise<void> {
        console.log("adding income started");
        if (income.value < 0) {
            throw new Error("Cost of income cannot be lower than zero");
        }
        const result = await this.incomeCollection.insertOne({
            value: new Double(income.value),
            date: income.date,
            category: income.category,
            description: income.description,
        });
        console.log(`Inserting success --> ${result.acknowledged}`);
    }
    async removeIncome(id: ObjectId): Promise<void> {
        console.log("removing income started");
        const result = await this.incomeCollection.deleteOne({
            _id: id,
        });
        if (!result.acknowledged) {
            throw new Error("removing income failed");
        }
        console.log("removing income successfull");
    }
    async updateIncome(id: ObjectId, income: Income): Promise<void> {
        console.log(`updating income ${id} started`);
        const result = await this.incomeCollection.updateOne(
            {
                _id: id,
            },
            {
                value: new Double(income.value),
                date: income.date,
                category: income.category,
                description: income.description,
            },
        );

        if (!result.acknowledged) {
            throw new Error(`updating income ${id} failed`);
        }
        console.log(`updating income ${id} successfull`);
    }
    async getIncomes(): Promise<Income[]> {
        console.log("get incomes started");
        const documents = await this.incomeCollection.find().toArray();
        if (!documents) {
            throw new Error("error during getting incomes from db");
        } else if (documents.length === 0) {
            throw new Error("incomes array is empty");
        }
        const incomes: Income[] = [];
        documents.forEach((doc) => {
            let category,
                desc: string = "";

            if (doc.category) {
                category = doc.category;
            }
            if (doc.description) {
                desc = doc.description;
            }
            const income: Income = {
                value: doc.value,
                date: doc.date,
                category: category,
                description: desc,
            };

            incomes.push(income);
        });

        return incomes;
    }
}
