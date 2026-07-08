import type { Expense } from "@exchange/types";
import { db } from "./connection.js";
import { ExpenseService } from "./expenseService/expenseService.js";

const expService = new ExpenseService(db.collection('expense'));
const expenseTest = {
    value: 5.02,
    date: new Date(),
    category: 'Food',
    description: 'test desc'
}

console.log(Date.now());
await expService.addExpense(expenseTest);
const expenses = await expService.getExpenses();

console.log(expenses[0]);