import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function ExpenseChart({ expenses }) {
  const categories = ["Food", "Transport", "Shopping", "Entertainment", "Other"];
  const categoryTotals = categories.map(
    (cat) => expenses.filter((e) => e.category === cat).reduce((acc, e) => acc + e.amount, 0)
  );

  const data = {
    labels: categories,
    datasets: [
      {
        label: "Expenses (Rs.)",
        data: categoryTotals,
        backgroundColor: "rgba(75, 192, 192, 0.6)"
      }
    ]
  };

  return (
    <div className="chart">
      <Bar data={data} />
    </div>
  );
}

export default ExpenseChart;
