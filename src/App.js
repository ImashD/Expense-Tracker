import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add new expenses to the front of the list
  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  const editExpense = (id, updatedExpense) => {
    setExpenses(
      expenses.map((expense) =>
        expense.id === id ? { ...expense, ...updatedExpense } : expense
      )
    );
    setEditingExpense(null);
  };

  const filteredExpenses = expenses.filter((e) => {
    const month = new Date(e.date).getMonth() + 1;
    return month === Number(selectedMonth);
  });

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <ExpenseForm
        onAdd={addExpense}
        onEdit={editExpense}
        editingExpense={editingExpense}
      />

      <div className="month-filter">
        <label>Select Month:</label>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {[...Array(12).keys()].map((m) => (
            <option key={m + 1} value={m + 1}>
              {new Date(0, m).toLocaleString("default", { month: "long" })}
            </option>
          ))}
        </select>
      </div>

      <ExpenseChart expenses={filteredExpenses} />

      <ExpenseList
        expenses={filteredExpenses}
        onDelete={deleteExpense}
        onStartEdit={(expense) => {
          setEditingExpense(expense);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <h2>
        Total Expense: Rs.
        {filteredExpenses
          .reduce((acc, e) => acc + parseFloat(e.amount), 0)
          .toFixed(2)}
      </h2>
    </div>
  );
}

export default App;
