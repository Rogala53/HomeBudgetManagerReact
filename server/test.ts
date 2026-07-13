import type { Expense, Income } from "@exchange/types";
import { db } from "./connection.js";
import { ExpenseService } from "./src/expenseService/expenseService.js";
import { IncomeService } from "./src/incomeService/IncomeService.js";
import { ObjectId } from "mongodb";

const expService = new ExpenseService(db.collection('expense'));
const incService = new IncomeService(db.collection('income'));
//expenses
const expenseTest: Expense = {
    value: 5.02,
    date: new Date(),
    category: 'Food',
    description: 'test desc'
}

// await expService.addExpense(expenseTest);
const expenses = await expService.getExpenses();
console.log(expenses);
const expenseFromDb = expenses[0];
// if (expenseFromDb) {
//     expenseFromDb.value = 500;
    // await expService.updateExpense(expenseFromDb);
    console.log(await expService.getExpenses());
    await expService.removeExpense(new ObjectId('6a54758a5582ecf68593aea9'));
    console.log(await expService.getExpenses());
// }
console.log('EXPENSES CRUD TEST END');


// //incomes
// const incomeTest: Income = {
//     value: 10.02,
//     date: new Date(),
//     category: 'Work',
//     description: 'rachunki'
// }

// await incService.addIncome(incomeTest);
// const incomes = await incService.getIncomes();
// console.log(incomes);
// const incomeFromDb = incomes[0];
// if (incomeFromDb) {
//     incomeFromDb.value = 100005;
//     await incService.updateIncome(incomeFromDb);
//     console.log(await incService.getIncomes());
//     await incService.removeIncome(incomeFromDb._id);
//     console.log(await incService.getIncomes());
// }

// console.log('INCOMES CRUD TEST END');

process.exit();

