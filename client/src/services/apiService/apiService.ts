import type { Transaction, Values, GetValuesDTO } from "../../types";
import type { IApiService } from "./IApiService";

export class ApiService implements IApiService {
    private readonly url: string;
    private readonly port: number;
    constructor(url: string, port: number) {
        this.url = url;
        this.port = port;
    }

    async getValues(): Promise<Values> {
        let incomes: Transaction[] = [];
        let expenses: Transaction[] = [];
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
    async addExpense(expense: Transaction): Promise<void> {
        const expenseWithNoId = {
            'category': expense.category,
            'date': expense.date.getTime(),
            'description': expense.description,
            'value': expense.value
        }
        const res = await fetch (`http://${this.url}:${this.port}/expense`, {
            method: "POST",
            body: JSON.stringify(expenseWithNoId),
            headers: {
                'content-type': 'application/json'
            }
        });

        if (!res.ok) {
            throw new Error('Something wrong');
        }
    }
    async deleteExpense(_id: string): Promise<void> {
        const res = await fetch(`http://${this.url}:${this.port}/expense?id=${_id}`, {
            method: "DELETE"
        });

        if (res.status === 400) {
            throw new Error("Validation error");
        } else if (res.status === 500) {
            throw new Error("Something went wrong, try again later");
        }
    }

    async updateExpense(expense: Transaction): Promise<void> {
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
    async addIncome(income: Transaction): Promise<void> {
        const incomeWithNoId = {
            'category': income.category,
            'date': income.date.getTime(),
            'description': income.description,
            'value': income.value
        }
        const res = await fetch (`http://${this.url}:${this.port}/income`, {
            method: "POST",
            body: JSON.stringify(incomeWithNoId),
            headers: {
                'content-type': 'application/json'
            }
        });

        if (!res.ok) {
            throw new Error('Something wrong');
        }
    }
    async deleteIncome(_id: string): Promise<void> {
        const res = await fetch(`http://${this.url}:${this.port}/income?id=${_id}`, {
            method: "DELETE"
        });

        if (res.status === 400) {
            throw new Error("Validation error");
        } else if (res.status === 500) {
            throw new Error("Something went wrong, try again later");
        }
    }

    async updateIncome(income: Transaction): Promise<void> {
        
        const res = await fetch(`http://${this.url}:${this.port}/income`, {
            headers: {
                'content-type': 'application/json'
            },
            method: "PUT",
            body: JSON.stringify(income)
        });

        if (!res.ok) {
            throw new Error('Something wrong');
        }
    }
}
