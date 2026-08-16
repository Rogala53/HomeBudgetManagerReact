import express from "express";
import cors from "cors";
import { db } from "./connection.js";
import { ExpenseService } from "./src/expenseService/expenseService.js";
import { IncomeService } from "./src/incomeService/IncomeService.js";
import { ValidationError } from "./src/errors/validationError.js";
import { RequestError } from "./src/errors/requestError.js";
import { DbError } from "./src/errors/dbError.js";
import { ObjectId } from "mongodb";
import type { WithId } from "mongodb";
import type { Expense, Income } from "@exchange/types";

const expenseService = new ExpenseService(db.collection("expense"));
const incomeService = new IncomeService(db.collection("income"));

const PORT = process.env.PORT || 5050;
const app = express();

app.use(cors());
app.use(express.json());

// get incomes and expenses
app.get("/values", async (req, res) => {
    try {
        if (req.headers.accept !== "application/json") {
            throw new RequestError("no accept header");
        }
        const requests = await Promise.allSettled([
            await incomeService.getIncomes(),
            await expenseService.getExpenses(),
        ]);
        const incomes = await requests[0];
        const expenses = await requests[1];

        res.setHeader("Content-Type", "application/json");
        res.status(200).json({ incomes: incomes, expenses: expenses });
    } catch (err) {
        if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof RequestError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "Undefined server error",
                },
            });
        }
    }
});
// add expense
app.post("/expense", async (req, res) => {
    try {
        if (req.header("Content-Type") !== "application/json") {
            throw new RequestError("Server accepts json content");
        }
        const data = req.body; // Date is send as unix timestamp

        if (!data.value || isNaN(data.value)) {
            throw new RequestError("Value is missing or it is not a number");
        }
        if (!data.date || isNaN(data.date)) {
            throw new RequestError("Date value is missing or it is not a number");
        }
        const category = data.category ?? "";
        const desc = data.description ?? "";

        const expenseToAdd: Expense = {
            value: data.value,
            date: data.date,
            category: category,
            description: desc,
        };
        console.log(expenseToAdd);

        await expenseService.addExpense(expenseToAdd);
        res.sendStatus(201);
    } catch (err) {
        if (err instanceof RequestError || err instanceof ValidationError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "Undefined server error",
                },
            });
        }
    } finally {
        res.send();
    }
});

// add income
app.post("/income", async (req, res) => {
    try {
        if (req.headers["content-type"] !== "application/json") {
            throw new RequestError("Client request invalid content-type header");
        }
        const data = req.body;
        if (!data.value || isNaN(data.value)) {
            throw new RequestError("Value is missing or it is not a number");
        }
        if (!data.date || isNaN(data.date)) {
            throw new RequestError("Date value is missing or it is not a number");
        }

        const category = data.category ?? "";
        const desc = data.description ?? "";

        const incomeToAdd: Income = {
            value: data.value,
            date: data.date,
            category: category,
            description: desc,
        };
        console.log(incomeToAdd);

        await incomeService.addIncome(incomeToAdd);
        res.sendStatus(201);
    } catch (err) {
        if (err instanceof RequestError || err instanceof ValidationError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "Undefined server error",
                },
            });
        }
    } finally {
        res.send();
    }
});

// delete expense
app.delete("/expense", async (req, res) => {
    try {
        const queryId = req.query.id?.toString();
        if (!queryId) {
            throw new ValidationError("No id parameter in query");
        }
        if (queryId.length !== 24) {
            throw new ValidationError("Id parameter must be 24 length string");
        }
        const id = new ObjectId(queryId);
        await expenseService.removeExpense(id);

        console.log(`removing expense ${id} successfull`);
        res.sendStatus(200);
    } catch (err) {
        if (err instanceof ValidationError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
            //if everything ok but no document with this id, it should be different type of error
        } else if (err instanceof Error) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "Undefined server error",
                },
            });
        }
    }
});

// delete income
app.delete("/income", async (req, res) => {
    try {
        if (!req.query.id) {
            throw new ValidationError("No id parameter in query");
        }
        const id = new ObjectId(req.query.id.toString());
        await incomeService.removeIncome(id);

        res.sendStatus(200);
    } catch (err) {
        if (err instanceof ValidationError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
            //if everything ok but no document with this id, it should be different type of error
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "Undefined server error",
                },
            });
        }
    }
});

// update expense
app.put("/expense", async (req, res) => {
    try {
        if (req.headers["content-type"] !== "application/json") {
            throw new RequestError("Wrong content-type header");
        }
        const data = req.body;
        if (!data._id || !data.value || !data.date) {
            throw new RequestError("At least one of required values is missing");
        }
        const cat = data.category ?? "";
        const desc = data.description ?? "";

        const expenseToUpdate: WithId<Expense> = {
            _id: data._id,
            value: data.value,
            date: data.date,
            category: cat,
            description: desc,
        };

        await expenseService.updateExpense(expenseToUpdate);

        res.sendStatus(200);
    } catch (err) {
        if (err instanceof RequestError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof ValidationError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof Error) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "undefined error",
                },
            });
        }
    }
});

// update income
app.put("/income", async (req, res) => {
    try {
        if (req.headers["content-type"] !== "application/json") {
            throw new RequestError("Wrong content-type header");
        }
        const data = req.body;
        if (!data._id || !data.value || !data.date) {
            throw new RequestError("At least one of required values is missing");
        }
        const cat = data.category ?? "";
        const desc = data.description ?? "";

        const incomeToUpdate: WithId<Expense> = {
            _id: data._id,
            value: data.value,
            date: data.date,
            category: cat,
            description: desc,
        };

        await incomeService.updateIncome(incomeToUpdate);
        res.sendStatus(200);
    } catch (err) {
        if (err instanceof RequestError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof DbError) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof ValidationError) {
            res.status(400).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else if (err instanceof Error) {
            res.status(500).json({
                error: {
                    name: err.name,
                    message: err.message,
                },
            });
        } else {
            res.status(500).json({
                error: {
                    name: "Undefined",
                    message: "undefined error",
                },
            });
        }
    }
});

// start the Express server
app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
