import { useState, useEffect } from "react";
import type { WithId, ObjectId } from "mongodb";
import type { Expense, Transaction } from "@exchange/types";
import TransactionTable from "../components/TransactionTable";
import type { PageProps } from "../App";
import EditTransactionWindow from "../components/editTransactionWindow";
import { expensesCategoriesDictionary } from "../categoriesDictionary";

export default function ExpensesPage({ apiService }: PageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [expenses, setExpenses] = useState<WithId<Expense>[]>([]);
    const [isEditWindowOpen, setIsEditWindowOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState<WithId<Transaction> | null>(null);

    const handleDelete = async (_id: ObjectId) => {
        try {
            await apiService.deleteExpense(_id);
        } catch (e) {
            console.log(e);
        }
    };

    const handleSaveEdit = async (expense: WithId<Expense>) => {
        try {
            await apiService.updateExpense(expense);
            setIsEditWindowOpen(false);
            const newExpenses = expenses.map((e) => {
                if (e._id === expense._id) {
                    return expense;
                } else {
                    return e;
                }
            });

            setExpenses(newExpenses);

            

            
        } catch (e) {
            console.log(e);
        }
    };

    //finish editing then push to git

    const showEditWindow = (transaction: Transaction) => {
        setTransactionToEdit(transaction);
        setIsEditWindowOpen(true);
    };

    useEffect(() => {
        document.title = "Wydatki";
        const loadData = async () => {
            try {
                const data = await apiService.getValues();
                if (data.expenses) {
                    setExpenses(data.expenses);
                }

                console.log(expenses);
            } catch (e) {
                console.log(e);
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="expenses-container">
            <h2>Wydatki</h2>
            <TransactionTable transactions={expenses} handleDelete={handleDelete} handleEdit={showEditWindow} />

            {isEditWindowOpen && transactionToEdit && (
                <EditTransactionWindow
                    transactionType="expense"
                    categories={Array.from(expensesCategoriesDictionary.keys())}
                    transaction={transactionToEdit}
                    onClose={() => setIsEditWindowOpen(false)}
                    onEdit={handleSaveEdit}
                />
            )}
        </div>
    );
}
