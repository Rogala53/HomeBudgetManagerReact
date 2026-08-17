import type { Transaction } from "../types";
import { useState } from "react";
import FormControl from "@mui/material/FormControl";
import NativeSelect from "@mui/material/NativeSelect";
import { DatePicker } from "@mui/x-date-pickers";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import InputLabel from "@mui/material/InputLabel";
import dayjs from "dayjs";
import { translateExpenseCategory, translateIncomeCategory } from "../categoriesDictionary";
import TextField from "@mui/material/TextField";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";

interface EditTransactionWindowProps {
    transactionType: string;
    transaction: Transaction;
    categories: string[];
    onClose(): void;
    onSave(transaction: Transaction): Promise<void>;
}

export default function EditTransactionWindow({
    transactionType,
    transaction,
    categories,
    onClose,
    onSave,
}: EditTransactionWindowProps) {
    const [date, setDate] = useState(new Date(transaction.date));
    const [category, setCategory] = useState(transaction.category);
    const [desc, setDesc] = useState(transaction.description);
    const [value, setValue] = useState(transaction.value);
    const [errorMessage, setErrorMessage] = useState<string>();

    const selectOptions = [];
    if (transactionType === "income")
        for (const cat of categories) {
            selectOptions.push({
                value: cat,
                label: translateIncomeCategory(cat),
            });
        }
    else if (transactionType === "expense") {
        for (const cat of categories) {
            selectOptions.push({
                value: cat,
                label: translateExpenseCategory(cat),
            });
        }
    }

    const handleSaveClick = async () => {
        if (!date) {
            setErrorMessage("Wybierz datę");
        } else if (category === "null") {
            setErrorMessage("Wybierz kategorię");
        } else if (!desc) {
            setErrorMessage("Dodaj opis");
        } else if (value === 0) {
            setErrorMessage("Wprowadź wartość");
        } else {
            const newTransaction: Transaction = {
                _id: transaction._id,
                date: date,
                category: category,
                description: desc,
                value: value,
            };
            await onSave(newTransaction);
        }
    };

    console.log(category);

    return (
        <div className="transaction-window">
            <CloseIcon cursor={"pointer"} onClick={onClose} className="close-transaction-icon" />
            <h2>Edycja Transakcji</h2>
            {errorMessage && <h4 className="error">{errorMessage}</h4>}
            <div className="transaction-form">
                <FormControl margin="normal" fullWidth>
                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DatePicker
                            label="Data"
                            format="DD.MM.YYYY"
                            defaultValue={dayjs(date)}
                            onChange={(newValue) => {
                                if (newValue) setDate(newValue.toDate());
                            }}
                        />
                    </LocalizationProvider>
                </FormControl>

                <FormControl margin="normal" fullWidth>
                    <InputLabel id="label-category" htmlFor="select-category">
                        Kategoria
                    </InputLabel>
                    <NativeSelect
                        id="select-category"
                        name="category"
                        placeholder="kategoria"
                        defaultValue={category || "----"}
                        onChange={(newValue) => setCategory(newValue.target.value)}
                    >
                        {selectOptions.map((opt) => {
                            return <option value={opt.value}>{opt.label}</option>;
                        })}
                    </NativeSelect>
                </FormControl>

                <FormControl margin="normal" fullWidth>
                    <TextField
                        id="input-desc"
                        size="small"
                        label="Opis"
                        fullWidth
                        defaultValue={desc}
                        onChange={(newValue) => setDesc(newValue.target.value)}
                    ></TextField>
                </FormControl>

                <FormControl margin="normal" fullWidth>
                    <TextField
                        type="number"
                        label="Wartość"
                        defaultValue={value}
                        onChange={(newValue) => setValue(Number(newValue.target.value))}
                    />
                </FormControl>
            </div>

            <Button className="edit-transaction-save-button" variant="contained" onClick={handleSaveClick}>
                Zapisz
            </Button>
        </div>
    );
}
