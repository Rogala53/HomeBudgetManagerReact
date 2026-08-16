import type { Income, Expense } from "@exchange/types";
import type { Values, GetValuesDTO } from "../../types";
import type { IApiService } from "./IApiService";
import type { WithId, ObjectId } from "mongodb";

export class ApiService implements IApiService {
    private readonly url: string;
    private readonly port: number;
    constructor(url: string, port: number) {
        this.url = url;
        this.port = port;
    }

    async getValues(): Promise<Values> {
        let incomes: WithId<Income>[] = [];
        let expenses: WithId<Expense>[] = [];
        try {
            const preparedUrl = `http://${this.url}:${this.port}/values`;
            const response = await fetch(preparedUrl, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                },
            });
            if (!response.ok) {
                throw new Error("error");
            }
            if (!response.body) {
                throw new Error("No response body");
            }
            const data: GetValuesDTO = await response.json();

            incomes = data.incomes.value;
            expenses = data.expenses.value;

            console.log(incomes, expenses);
        } catch (err) {
            console.log(err);
        }

        return {
            incomes: incomes,
            expenses: expenses,
        };
    }

    async deleteExpense(_id: ObjectId): Promise<void> {
        const res = await fetch(`http://${this.url}:${this.port}/expense?id=${_id}`, {
            method: "DELETE"
        });

        if (res.status === 400) {
            throw new Error("Validation error");
        } else if (res.status === 500) {
            throw new Error("Something went wrong, try again later");
        }
    }

    async updateExpense(expense: Expense): Promise<void> {
        console.log(JSON.stringify(expense));
        const res = await fetch(`http://${this.url}:${this.port}/expense`, {
            headers: {
                'content-type': 'application/json'
            },
            method: "PUT",
            body: JSON.stringify(expense)
        });

        if (!res.ok) {
            throw new Error('Something wrong');
        }
    }
}
