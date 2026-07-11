import type { Expense } from "@exchange/types";
import { db } from "./connection.js";
import { ExpenseService } from "./src/expenseService/expenseService.js";

const expService = new ExpenseService(db.collection('expense'));
const expenseTest: Expense = {
    value: 5.02,
    date: new Date(),
    category: 'Food',
    description: 'test desc'
}

console.log(Date.now());
await expService.addExpense(expenseTest);
const expenses = await expService.getExpenses();
console.log(expenses);
const expenseFromDb = expenses[0];
if (expenseFromDb) {
    expenseFromDb.value = 500;
    await expService.updateExpense(expenseFromDb);
    console.log(await expService.getExpenses());
    await expService.removeExpense(expenseFromDb._id);
    console.log(await expService.getExpenses());
}