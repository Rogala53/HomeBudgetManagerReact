import { useState, useEffect } from "react";
import type { Transaction } from "..//types";
import TransactionTable from "../components/TransactionTable";
import type { PageProps } from "../App";
import EditTransactionWindow from "../components/editTransactionWindow";
import { expensesCategoriesDictionary } from "../categoriesDictionary";
import Button from "@mui/material/Button";
import { ValidationError } from "../errors/errors";
export default function ExpensesPage({ apiService }: PageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [expenses, setExpenses] = useState<Transaction[]>([]);
    const [isEditWindowOpen, setIsEditWindowOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState<Transaction | null>(null);
    const [mode, setMode] = useState('add');

    const handleAdd = async (expense: Transaction) => {
        try {
            await apiService.addExpense(expense);

            setIsEditWindowOpen(false);
            
            
            window.location.reload(); 
            //#TODO refreshes page to get current transactions with their id's it would be good to make api responses _id of new object so the page would only rerender table without reloading whole page
        } catch (e) {
            console.log(e);
        }
    }

    const handleDelete = async (_id: string) => {
        try {
            await apiService.deleteExpense(_id);

            const newExpenses = expenses.filter(e => e._id !== _id);
            setExpenses(newExpenses);
        } catch (e) {
            console.log(e);
        }
    };

    const handleEdit = async (expense: Transaction) => {
        try {
            if (expense.category === 'null') {
                throw new ValidationError('Category must be selected');
            }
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

    const handleAddClick = () => {
        const emptyTransaction: Transaction = {
            _id: '',
            category: 'null',
            date: new Date(),
            description: '',
            value: 0
        }
        setMode('add');
        setTransactionToEdit(emptyTransaction)
        setIsEditWindowOpen(true);
    }

    //finish editing then push to git

    const handleEditClick = (transaction: Transaction) => {
        setMode('edit');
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
            <Button onClick={handleAddClick} variant="contained">Dodaj</Button>
            <TransactionTable transactions={expenses} handleDelete={handleDelete} handleEdit={handleEditClick} />

            {isEditWindowOpen && transactionToEdit && (
                <EditTransactionWindow
                    transactionType="expense"
                    categories={Array.from(expensesCategoriesDictionary.keys())}
                    transaction={transactionToEdit}
                    onClose={() => setIsEditWindowOpen(false)}
                    onSave={mode === 'add' ? handleAdd : handleEdit}
                />
            )}
        </div>
    );
}
