import type { WithId, ObjectId } from "mongodb";
import type { Transaction } from "@exchange/types";
import { CgDetailsMore } from "react-icons/cg";
import { RiDeleteBin7Fill } from "react-icons/ri";
import { translateExpenseCategory } from "../categoriesDictionary";

interface TransactionRowProps {
    transaction: WithId<Transaction>,
    handleDelete(_id: ObjectId): Promise<void>,
    handleEdit(transaction: Transaction): void
}

export default function TransactionRow({transaction, handleDelete, handleEdit}: TransactionRowProps) {
    const date = new Date(transaction.date);
    const category = translateExpenseCategory(transaction.category);


    const handleEditClick = () => {
        handleEdit(transaction)
    }
    const handleDeleteClick = async () => {
        await handleDelete(transaction._id);
    }
    return (
        <tr className="transaction-table-row">
            <td className="actions-cell">
                <CgDetailsMore className="details-icon" onClick={handleEditClick} cursor={"pointer"}/>
                <RiDeleteBin7Fill onClick={handleDeleteClick} cursor={"pointer"} color="#1b1b1b" />

            </td>
            <td>
                {date.toLocaleDateString('pl-PL', {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric"
                })}
            </td>
            <td>
                {category}
            </td>
            <td>
                {transaction.description}
            </td>
            <td>
                {transaction.value}
            </td>
        </tr>
    )
}