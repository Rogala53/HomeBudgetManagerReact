import type { Income } from "@exchange/types";
import { ObjectId, Collection, Double } from "mongodb";
import type { WithId } from "mongodb";
import type { IIncomeService } from "./IIncomeService.js";
import { ValidationError } from "../errors/validationError.js";
import { DbError } from "../errors/dbError.js";

export class IncomeService implements IIncomeService {
    constructor(private readonly incomeCollection: Collection) { }
    async addIncome(income: Income): Promise<void> {
        console.log("adding income started");
        if (income.value < 0) {
            throw new ValidationError("Cost of income cannot be lower than zero");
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

        if (result.deletedCount === 0) {
            throw new ValidationError('No document with this id found');
        }
        if (!result.acknowledged) {
            throw new DbError("removing income failed");
        }
        console.log("removing income successfull");
    }
    async updateIncome(income: WithId<Income>): Promise<void> {
        console.log(`updating income ${income._id} started`);
        const result = await this.incomeCollection.updateOne(
            {
                _id: income._id,
            }, {
            $set: {
                value: new Double(income.value),
                date: income.date,
                category: income.category,
                description: income.description,
            },
        }
        );
        if (result.matchedCount === 0) {
            throw new ValidationError(`Expense ${income._id} not found`);
        }
        if (!result.acknowledged) {
            throw new DbError(`updating income ${income._id} failed`);
        }
        console.log(`updating income ${income._id} successfull`);
    }
    async getIncomes(): Promise<WithId<Income>[]> {
        console.log("get incomes started");
        const documents = await this.incomeCollection.find().toArray();
        if (!documents) {
            throw new DbError("error during getting incomes from db");
        } else if (documents.length === 0) {
            return [];
        }
        const incomes: WithId<Income>[] = [];
        documents.forEach((doc) => {
            let category,
                desc: string = "";

            if (doc.category) {
                category = doc.category;
            }
            if (doc.description) {
                desc = doc.description;
            }
            const income: WithId<Income> = {
                _id: doc._id,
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
