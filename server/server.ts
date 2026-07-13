import express, { type Request } from "express";
import cors from "cors";
import { db } from "./connection.js";
import { ExpenseService } from "./src/expenseService/expenseService.js";
import { IncomeService } from "./src/incomeService/IncomeService.js";
import { ValidationError } from "./src/errors/validationError.js";
import { RequestError } from "./src/errors/requestError.js";
import { DbError } from "./src/errors/dbError.js";
import { ObjectId } from "mongodb";
import type { Expense } from "@exchange/types";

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
    res.writeHead(200);
    res.setHeader('Content-Type', 'application/json');
    res.json({incomes: incomes, expenses: expenses});
  } catch(err) {
    if (err instanceof ValidationError) {
      res.writeHead(400,`${err.name}: ${err.message}`);
    } else if (err instanceof DbError) {
      res.writeHead(500, `${err.name}: ${err.message}`);
    } else {
      res.writeHead(500, 'Undefined server error');
    }
  } finally {
    res.send();
  }

});

app.post("/expense", (req, res) => {
  try {
    if (!req.accepts('application/json')) {
      throw new RequestError('Client doesn\'t accept json response');
    }
    const data = req.body;
    //TODO convert body request on Expense object and send to service
} catch (err) {
  if (err instanceof RequestError || err instanceof ValidationError) {
    res.writeHead(400, `${err.name}: ${err.message}`);
  }
  else if (err instanceof DbError) {
    res.writeHead(500, `${err.name}: ${err.message}`);
  } else {
    res.writeHead(500, 'Undefined server error');
  }
} finally {
  res.send();
}

})

app.post("/income", async (req, res) => {
  try {
    if (!req.accepts('application/json')) {
      throw new RequestError('Client doesn\'t accept json response');
    }
    const data = req.body;
    //TODO convert body request on Income object and send to service
  } catch (err) {
    if (err instanceof RequestError || err instanceof ValidationError) {
      res.writeHead(400, `${err.name}: ${err.message}`);
    }
    else if (err instanceof DbError) {
      res.writeHead(500, `${err.name}: ${err.message}`);
    }
    else {
      res.writeHead(500, 'Undefined server error');
    }
  } finally {
    res.send();
  }
})

app.delete("/expense", async (req, res) => {
  try {
    if (!req.query.id) {
      throw new ValidationError('No id parameter in query');
    }
    const id = new ObjectId(req.query.id.toString());
    await expenseService.removeExpense(id);
  } catch (err) {
    if (err instanceof ValidationError) {
      res.writeHead(400, `${err.name}: ${err.message}`);
    }
    else if (err instanceof DbError) {
      res.writeHead(500, `${err.name}: ${err.message}`);
      //if everything ok but no document with this id, it should be different type of error
    }
    else {
      res.writeHead(500, 'Undefined server error');
    }
  } finally {
    res.send();
  }
})

app.delete("/income", async (req, res) => {
  try {
    if (!req.query.id) {
      throw new ValidationError('No id parameter in query');
    }
    const id = new ObjectId(req.query.id.toString());
    await incomeService.removeIncome(id);
  } catch (err) {
    if (err instanceof ValidationError) {
      res.writeHead(400, `${err.name}: ${err.message}`);
    }
    else if (err instanceof DbError) {
      res.writeHead(500, `${err.name}: ${err.message}`);
      //if everything ok but no document with this id, it should be different type of error
    }
    else {
      res.writeHead(500, 'Undefined server error');
    }
  } finally {
    res.send();
  }
})

// start the Express server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});