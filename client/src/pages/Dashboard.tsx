import { PieChart, type PieChartProps } from "../components/PieChart";
import type {Income, Expense} from "@exchange/types"


export type DashboardProps = {
    incomes: Income[],
    expenses: Expense[]

}

export default function Dashboard({incomes, expenses}: DashboardProps) {
    const incomesValues: number[] = incomes.map(i => i.value);
    const expensesValues: number[] = expenses.map(i => i.value);


    const pieProps:PieChartProps = {
        labels: ['Przychody', 'Wydatki'],
        incomes: incomesValues,
        expenses: expensesValues,
        // label: 'Label'
    }
    return (
        <div className="dashboard-container">
            <h2>Dashboard</h2>
            <div className="charts-wrapper">
                <PieChart  {...pieProps} />
            </div>
        </div>
    )
}