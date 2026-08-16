export interface Income extends Transaction {
}

export interface Expense extends Transaction {
}

export interface Transaction {
    value: number,
    date: Date,
    category: string,
    description: string
}