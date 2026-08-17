
export interface GetValuesDTO {
    incomes: {
        status: string,
        value: []
    },
    expenses: {
        status: string,
        value: Transaction[]
    }
}

export interface Values {
    incomes: Transaction[],
    expenses: Transaction[]
}

export interface Transaction {
    _id: string;
    value: number,
    date: Date,
    category: string,
    description: string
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