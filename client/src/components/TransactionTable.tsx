import type { Transaction } from "../types"
import TransactionRow from "./TransactionRow";

export interface TransactionTableProps {
    transactions: Transaction[];
    handleDelete(_id: string): Promise<void>,
    handleEdit(transaction: Transaction): void
}

export default function TransactionTable({transactions, handleDelete, handleEdit}: TransactionTableProps) {
    
    return (
        <div className="table-container">
        <table className="transaction-table">
            <thead>
                <tr>
                    <th></th>
                    <th>Data</th>
                    <th>Kategoria</th>
                    <th>Opis</th>
                    <th>Wartość</th>
                </tr>
            </thead>
            <tbody>
                {transactions.map((transaction) => {
                    return <TransactionRow transaction={transaction} handleDelete={handleDelete} handleEdit={handleEdit}></TransactionRow>
                })}
            </tbody>  
        </table>
        </div>
    )
}