import type { Expense } from "@exchange/types";
import type { IExpenseService } from "./IExpenseService.js";
import { Collection, ObjectId, Double } from "mongodb";
import type { WithId} from "mongodb";

export class ExpenseService implements IExpenseService {
    constructor(private expenseCollection: Collection) {}
    async addExpense(expense: Expense): Promise<void> {
        console.log('adding expense started');
        if (expense.value < 0) {
            throw new Error('Cost of expense cannot be lower than zero');
        }
        const result = await this.expenseCollection.insertOne({
            value: new Double(expense.value),
            date: expense.date,
            category: expense.category,
            description: expense.description
        });
        console.log(`Inserting success --> ${result.acknowledged}`);
    }
    async removeExpense(id: ObjectId): Promise<void> {
        console.log('removing expense started');
        const result = await this.expenseCollection.deleteOne({
            _id: id
        });
        if (!result.acknowledged) {
            throw new Error('removing expense failed');
        }
        console.log('removing expense successfull');
    }

    async updateExpense(expense: WithId<Expense>): Promise<void> {
        console.log(`updating expense ${expense._id} started`);
        const result = await this.expenseCollection.updateOne({
            _id: expense._id
        }, {
            $set: {
            value: new Double(expense.value),
            date: expense.date,
            category: expense.category,
            description: expense.description
            }
        });

        if (!result.acknowledged) {
            throw new Error(`updating expense ${expense._id} failed`);
        }
        console.log(`updating expense ${expense._id} successfull`);
    }

    async getExpenses(): Promise<WithId<Expense>[]> {
        console.log('get expenses started');
        const documents = await this.expenseCollection.find().toArray();
        if (!documents) {
            throw new Error('error during getting expenses from db');
        } else if (documents.length === 0) {
            return [];
        }
        const expenses: WithId<Expense>[] = [];
        documents.forEach((doc) => {
            let category, desc: string = '';
            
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
                description: desc
            }

            expenses.push(expense);
        })

        return expenses;

    }

    
}