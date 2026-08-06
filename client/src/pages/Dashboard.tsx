import { useEffect, useState } from "react";
import type { Income, Expense } from "@exchange/types";
// import { expenseCategories, incomeCategories } from "../types";
import { ApiService } from "../services/apiService/apiService";
import type { WithId } from "mongodb";
import { AnimatedNumberComp } from "../components/AnimatedNumber";
import {
    Legend,
    Title,
    Chart,
    ArcElement,
    Tooltip,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
} from "chart.js";
import { Line, Pie } from "react-chartjs-2";
import SlotCounter from "react-slot-counter";
import { months } from "../months";

Chart.register(Legend, Title, ArcElement, Tooltip, CategoryScale, LinearScale, PointElement, LineElement);


const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
        signDisplay: 'always'
    }).format(num);
};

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

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    const expenseCategoriesValue: Map<string, number> = new Map();
    const incomeCategoriesValue: Map<string, number> = new Map();

    const totalexpensesByMonth: number[] = new Array(12).fill(0);
    const totalIncomesByMonth: number[] = new Array(12).fill(0);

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
        const date = new Date(expense.date);
        const yearOfExpense = date.getFullYear();
        const monthOfExpense = date.getMonth();
        if (yearOfExpense === currentYear) {
            totalexpensesByMonth[monthOfExpense] += expense.value;

            if (monthOfExpense === currentMonth) {
                monthStatus -= expense.value;
            }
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
        const date = new Date(income.date);
        const yearOfIncome = date.getFullYear();
        const monthOfIncome = date.getMonth();
        if (yearOfIncome === currentYear) {
            totalIncomesByMonth[monthOfIncome] = income.value;
            if (monthOfIncome === currentMonth) {
                monthStatus += income.value;
            }
        }
    }

    const monthStatusElement = document.querySelector('.month-status');
    const monthStatusSpan = document.querySelector('.month-status-currency');

    if (monthStatusElement) {
        if (monthStatus >= 0) {
            monthStatusElement.classList.add('green');
            if (monthStatusSpan) {
                monthStatusSpan.classList.add('green')
            }

        } else {
            monthStatusElement.classList.add('red');
            if (monthStatusSpan) {
                monthStatusSpan.classList.add('red');
            }
        }
    }

    const totalStatusElement = document.querySelector(".total-status");
    const totalStatusSpan = document.querySelector(".total-status-currency");
    const totalStatus = totalIncomeValue - totalExpenseValue;
    if (totalStatusElement) {
        if (totalStatus >= 0) {
            totalStatusElement.classList.add("green");
            if (totalStatusSpan) {
                totalStatusSpan.classList.add("green");
            }
        } else {
            totalStatusElement.classList.add("red");
            if (totalStatusSpan) {
                totalStatusSpan.classList.add("red");
            }
        }
    }

    console.log("total income by month in this year: ", totalIncomesByMonth);
    console.log("total expenses by month in this year: ", totalexpensesByMonth);
    console.log("months ", months);

    return (
        <div className="dashboard-container">
            <div className="total-values-container">
                {/* <AnimatedNumberComp value={totalExpenseValue} name={"Wydatki"} />
                    <AnimatedNumberComp value={totalIncomeValue} name={"Przychody"} /> */}
                <div className="month-status-container">
                    <h3>Status miesiąca</h3>
                    <SlotCounter value={formatNumber(monthStatus)} containerClassName="month-status" />
                    <span className="month-status-currency"> zł</span>
                </div>
            </div>
            <div className="charts-wrapper">
                <div className="chart-container total-status-container">
                    <h2>Łącznie</h2>
                    <SlotCounter value={formatNumber(totalStatus)} containerClassName="total-status" />
                    <span className="total-status-currency"> zł</span>

                    <Pie
                        options={{
                            animation: {
                                animateScale: true,
                            },
                        }}
                        data={{
                            labels: ["Przychody", "Wydatki"],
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
                <div className="chart-container" id="months-container">
                    <h2>Rok {currentYear}</h2>
                    <h3></h3>
                    <Line
                        options={{
                            responsive: true,
                            maintainAspectRatio: true,
                        }}
                        data={{
                            labels: months,
                            datasets: [
                                {
                                    backgroundColor: "rgb(47, 209, 14)",
                                    label: "Przychody",
                                    data: Array.from(totalIncomesByMonth.values()),
                                    borderColor: "rgb(47, 209, 14)",
                                },
                                {
                                    backgroundColor: "rgb(216,27,96)",
                                    label: "Wydatki",
                                    data: Array.from(totalexpensesByMonth.values()),
                                    borderColor: "rgb(216,27,96)",
                                },
                            ],
                        }}
                    />
                </div>
                <div className="chart-container">
                    <h3>Wydatki</h3>
                    <Pie
                        options={{
                            plugins: {
                                legend: {
                                    position: "right",
                                    align: "start",
                                },
                            },
                        }}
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
                                        "rgb(216,27,96)",
                                    ],
                                    label: "Suma",
                                    data: Array.from(expenseCategoriesValue.values()),
                                    // tu powinny być wydatki na kategorie
                                    borderWidth: 0,
                                },
                            ],
                        }}
                    />
                </div>
                <div className="chart-container">
                    <h3>Przychody</h3>
                    <Pie
                        options={{
                            plugins: {
                                legend: {
                                    position: "right",
                                    align: "start",
                                },
                            },
                        }}
                        data={{
                            labels: Array.from(incomeCategoriesValue.keys()),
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
                                        "rgb(216,27,96)",
                                    ],
                                    label: "Suma",
                                    data: Array.from(incomeCategoriesValue.values()),
                                    // tu powinny być wydatki na kategorie
                                    borderWidth: 0,
                                },
                            ],
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
