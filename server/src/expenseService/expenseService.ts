import type { Expense } from "@exchange/types";
import type { IExpenseService } from "./IExpenseService.js";
import { Collection, ObjectId, Double } from "mongodb";
import type { WithId } from "mongodb";
import { MongoServerError } from "mongodb";
import { DbError } from "../errors/dbError.js";
import { ValidationError } from "../errors/validationError.js";

export class ExpenseService implements IExpenseService {
    constructor(private expenseCollection: Collection) {}
    async addExpense(expense: Expense): Promise<void> {
        console.log("adding expense started");
        if (expense.value < 0) {
            throw new ValidationError("Cost of expense cannot be lower than zero");
        }
        try {
            await this.expenseCollection.insertOne({
                value: new Double(expense.value),
                date: new Date(expense.date),
                category: expense.category,
                description: expense.description,
            });
        } catch (err) {
            if (err instanceof MongoServerError) {
                if (err.code === 121) {
                    throw new ValidationError(err.errmsg);
                }

                throw new DbError(err.errmsg);
            }

            throw err;
        }
    }
    async removeExpense(id: ObjectId): Promise<void> {
        console.log(`removing expense ${id} started`);
        const result = await this.expenseCollection.deleteOne({
            _id: id,
        });

        if (result.deletedCount === 0) {
            throw new ValidationError("No document with this id found");
        }
        if (!result.acknowledged) {
            throw new DbError(`removing expense ${id} failed`);
        }
    }

    async updateExpense(expense: WithId<Expense>): Promise<void> {
        console.log(`updating expense ${expense._id} started`);
        const result = await this.expenseCollection.updateOne(
            {
                _id: new ObjectId(expense._id),
            },
            {
                $set: {
                    value: new Double(expense.value),
                    date: new Date(expense.date),
                    category: expense.category,
                    description: expense.description,
                },
            },
        );
        if (result.matchedCount === 0) {
            throw new ValidationError(`Expense ${expense._id} not found`);
        }
        if (!result.acknowledged) {
            throw new DbError(`updating expense ${expense._id} failed`);
        }
        console.log(`updating expense ${expense._id} successfull`);
    }

    async getExpenses(): Promise<WithId<Expense>[]> {
        console.log("get expenses started");
        const documents = await this.expenseCollection.find().toArray();
        if (!documents) {
            throw new DbError("error during getting expenses from db");
        } else if (documents.length === 0) {
            return [];
        }
        const expenses: WithId<Expense>[] = [];
        documents.forEach((doc) => {
            let category,
                desc: string = "";

            if (doc.category) {
                category = doc.category;
            }
            if (doc.description) {
                desc = doc.description;
            }
            const expense: WithId<Expense> = {
                _id: doc._id,
                value: doc.value,
                date: doc.date,
                category: category,
                description: desc,
            };

            expenses.push(expense);
        });

        return expenses;
    }
}
