import { useEffect, useState } from "react";
import type { Income, Expense } from "@exchange/types";
// import { expenseCategories, incomeCategories } from "../types";
import { ApiService } from "../services/apiService/apiService";
import type { WithId } from "mongodb";
import {AnimatedNumberComp} from "../components/AnimatedNumber";
import { Legend, Title, Chart, ArcElement, Tooltip } from "chart.js";
import { Pie } from "react-chartjs-2";
import SlotCounter from "react-slot-counter";

Chart.register(Legend, Title, ArcElement, Tooltip);

export default function Dashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [incomes, setIncomes] = useState<WithId<Income>[]>([]);
    const [expenses, setExpenses] = useState<WithId<Expense>[]>([]);



    useEffect(() => {
        document.title = "Dashboard";
        async function loadData() {
            try {
                const url = "127.0.0.1";
                const port = 5050;
                const apiService = new ApiService(url, port);

                const data = await apiService.getValues();
                console.log("API RESPONSE");
                console.log(data.incomes);
                console.log(data.expenses);
                console.log("API RESPONSE END");

                if (data.incomes && data.expenses) {
                    setIncomes(data.incomes);
                    setExpenses(data.expenses);
                }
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

    const currentMonth = new Date().getMonth(); 


    const expenseCategoriesValue: Map<string, number> = new Map();
    const incomeCategoriesValue: Map<string, number> = new Map();


    let totalExpenseValue = 0;
    let totalIncomeValue = 0;
    let monthStatus = 0;

    for (const expense of expenses) {
        const currentCategoryValue = expenseCategoriesValue.get(expense.category);
        if (!currentCategoryValue) {
            expenseCategoriesValue.set(expense.category, expense.value);
        } else {
            expenseCategoriesValue.set(expense.category, currentCategoryValue + expense.value);
        }
        totalExpenseValue += expense.value;
        
        if (new Date(expense.date).getMonth() === currentMonth) {
            monthStatus -= expense.value;
        }
    }

    for (const income of incomes) {
        const currentCategoryValue = incomeCategoriesValue.get(income.category);
        if (!currentCategoryValue) {
            incomeCategoriesValue.set(income.category, income.value);
        } else {
            incomeCategoriesValue.set(income.category, currentCategoryValue + income.value);
        }
        totalIncomeValue += income.value;

        if (new Date(income.date).getMonth() === currentMonth) {
            monthStatus += income.value;
        }

        const monthStatusElement = document.querySelector('.month-status-container');
        const plusElement = document.querySelector('.month-status-plus');
        if (monthStatusElement && plusElement) {
            const spans = monthStatusElement.querySelectorAll('span');
            for (const span of spans) {
                if (monthStatus >= 0) {
                span.classList.add('green');
                    plusElement.classList.add('show');
            } else {
                span.classList.add('red');
                plusElement.classList.add('hide');
            }
            }
            
        }
    }



    return (
        <div className="dashboard-container">
            <h1>Podsumowanie</h1>
            <div className="charts-wrapper">
                <div className="chart-container">
                    <h3>Ogólnie</h3>
                    <Pie
                        data={{
                            labels: ['Przychody', 'Wydatki'],
                            datasets: [
                                {
                                    backgroundColor: ["rgb(47, 209, 14)", "rgb(217, 33, 33)"],
                                    label: "Suma",
                                    data: [totalIncomeValue, totalExpenseValue],
                                    borderWidth: 0,
                                },
                            ],
                        }}
                    />
                </div>
                <div className="chart-container">
                    <h3>Wydatki</h3>
                    <Pie
                        data={{
                            labels: Array.from(expenseCategoriesValue.keys()),
                            datasets: [
                                {
                                    backgroundColor: [
                                        "rgb(30, 136, 229)",
                                        "rgb(229, 57, 53)",
                                        "rgb(67,160,71)",
                                        "rgb(253,216,53)",
                                        "rgb(142,36,170)",
                                        "rgb(251,140,0)",
                                        "rgb(3,155,229)",
                                        "rgb(216,27,96)"
                                        
                                    ],
                                    label: "Suma",
                                    data: Array.from(expenseCategoriesValue.values()),
                                    borderWidth: 0,
                                },
                            ],
                        }}
                    />
                </div>
                <div className="total-values-container">
                    <AnimatedNumberComp value={totalExpenseValue} name={"Wydatki"} />
                    <AnimatedNumberComp value={totalIncomeValue} name={"Przychody"} />
                    <div className="month-status-container">
                        <h3>Status miesiąca</h3>
                        <span className="month-status-plus">+</span><SlotCounter value={monthStatus} /><span className="animated-number-currency"> zł</span>
                    </div>
                </div>
                
            </div>
        </div>
    );
}
