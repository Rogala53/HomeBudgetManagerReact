import express from "express";
import cors from "cors";
import { db } from "./connection.js";
import { ExpenseService } from "./src/expenseService/expenseService.js";
import { IncomeService } from "./src/incomeService/IncomeService.js";
import { ok } from "node:assert";

const expenseService = new ExpenseService(db.collection('expense'));
const incomeService = new IncomeService(db.collection('income'));

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/values", async (req, res) => {
  try {
    const incomes = await incomeService.getIncomes();
    const expenses = await expenseService.getExpenses();
    
    res.send({incomes: incomes, expenses: expenses});
  } catch(err) {
    res.sendStatus(500);
  }

})

app.post("/expense", (req, res) => {

})

app.post("/income", (req, res) => {

})

app.delete("/expense", (req, res) => {

})

app.delete("/income", (req, res) => {

})

// start the Express server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
