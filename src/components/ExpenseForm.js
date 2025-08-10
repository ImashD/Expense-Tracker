import React, { useState, useEffect } from "react";

function ExpenseForm({ onAdd, onEdit, editingExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount);
      setCategory(editingExpense.category);
      setDate(editingExpense.date);
    }
  }, [editingExpense]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) return;

    if (editingExpense) {
      onEdit(editingExpense.id, {
        title,
        amount: parseFloat(amount),
        category,
        date,
      });
    } else {
      onAdd({
        id: Date.now(),
        title,
        amount: parseFloat(amount),
        category,
        date,
      });
    }

    setTitle("");
    setAmount("");
    setDate("");
    setCategory("Other");
  };

  return (
    <form className="expense-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Expense Description"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Entertainment</option>
        <option>Other</option>
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button type="submit">{editingExpense ? "Update" : "Add"}</button>
    </form>
  );
}

export default ExpenseForm;
