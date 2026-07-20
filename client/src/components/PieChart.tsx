// import { Legend, Title } from 'chart.js';
import { Pie } from 'react-chartjs-2';

export type PieChartProps = {
    labels: string[],
    incomes: number[],
    expenses: number[]
    // title: string
}
export function PieChart({ labels, incomes, expenses, /*title*/ }: PieChartProps) {
    // const options = {
    //     Legend: true,
    //     Title: title
    // }

    return (
        <div className="chart-container">
            <Pie data={{
                labels: labels,
                datasets: [{
                  label: 'Przychody',
                  data: incomes,
                  borderWidth: 1
                }, {
                    label: 'Wydatki',
                    data: expenses,
                    borderWidth: 1
                }]
            }}/>  
        </div>
    )
}