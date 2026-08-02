import type { Income, Expense } from "@exchange/types";
import type { WithId } from "mongodb";

export interface GetValuesDTO {
    incomes: {
        status: string,
        value: WithId<Income>[]
    },
    expenses: {
        status: string,
        value: WithId<Expense>[]
    }
}

export interface Values {
    incomes: WithId<Income>[],
    expenses: WithId<Expense>[]
}

// export const expenseCategories = [
//     'Food',
//     'Bills',
//     'Entertainment',
//     'Transport',
//     'Clothing',
//     'Education',
//     'Health',
//     'Other'
// ];

// export const incomeCategories = [
//     'Work',
//     'Sale',
//     'Donation'
// ];