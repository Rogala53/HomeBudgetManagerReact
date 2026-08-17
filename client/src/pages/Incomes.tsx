import { useState, useEffect } from "react";
import type { Transaction } from "../types";
import Button from "@mui/material/Button";
import type { PageProps } from "../App";
import TransactionTable from "../components/TransactionTable";
import EditTransactionWindow from "../components/editTransactionWindow";
import { incomesCategoriesDictionary } from "../categoriesDictionary";
import { ValidationError } from "../errors/errors";

export default function IncomesPage({ apiService }: PageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [incomes, setIncomes] = useState<Transaction[]>([]);
    const [isEditWindowOpen, setIsEditWindowOpen] = useState(false);
    const [transactionToEdit, setTransactionToEdit] = useState<Transaction>();
    const [mode, setMode] = useState('add');

    const handleAdd = async (income: Transaction): Promise<void> => {
        try {
            await apiService.addIncome(income);

            setIsEditWindowOpen(false);

            window.location.reload(); 
            //#TODO refreshes page to get current transactions with their id's it would be good to make api responses _id of new object so the page would only rerender table without reloading whole page
        } catch (e) {
            console.log(e);
        }
    };

    const handleAddClick = () => {
        const emptyIncome: Transaction = {
            _id: "",
            category: "null",
            date: new Date(),
            description: "",
            value: 0,
        };

        setMode('add');
        setTransactionToEdit(emptyIncome);
        setIsEditWindowOpen(true);
    };

    const handleDelete = async (_id: string) => {
        try {
            await apiService.deleteIncome(_id);

            const newIncomes = incomes.filter(i => i._id !== _id);
            setIncomes(newIncomes);
        } catch (e) {
            console.log(e);
        }
    };

    const handleEdit = async (income: Transaction) => {
        try {
            if (income.category === 'null') {
                throw new ValidationError('Category must be selected');
            }
            await apiService.updateIncome(income);
            setIsEditWindowOpen(false);
            const newIncomes = incomes.map((e) => {
                if (e._id === income._id) {
                    return income;
                } else {
                    return e;
                }
            });

            setIncomes(newIncomes);
        } catch (e) {
            console.log(e);
        }
    };

    const handleEditClick = (transaction: Transaction) => {
        setMode('edit');
        setTransactionToEdit(transaction);
        setIsEditWindowOpen(true);
    };

    useEffect(() => {
        document.title = "Przychody";

        async function loadData() {
            try {
                const data = await apiService.getValues();
                if (data.incomes) {
                    setIncomes(data.incomes);
                }

                console.log("INCOMES");
                console.log(incomes);
            } catch (e) {
                console.log(e);
            } finally {
                setIsLoading(false);
            }
        }
        loadData();
    }, []);

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="expenses-container">
            <h2>Przychody</h2>
            <Button onClick={handleAddClick} variant="contained">
                Dodaj
            </Button>
            <TransactionTable
                transactions={incomes}
                handleDelete={handleDelete}
                handleEdit={handleEditClick}
            ></TransactionTable>

            {isEditWindowOpen && transactionToEdit && <EditTransactionWindow categories={Array.from(incomesCategoriesDictionary.keys())}
             onClose={() => setIsEditWindowOpen(false)}
             onSave={mode === 'add' ? handleAdd : handleEdit}
             transaction={transactionToEdit}
             transactionType="income"
             />}
        </div>
    );
}
