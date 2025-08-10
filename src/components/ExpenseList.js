import React from "react";

function ExpenseList({ expenses, onDelete, onStartEdit }) {
  return (
    <ul className="expense-list">
      {expenses.map((e) => (
        <li key={e.id}>
          <span>
            {e.title} - Rs.{e.amount} ({e.category})
          </span>
          <button onClick={() => onStartEdit(e)}>✏️</button>
          <button onClick={() => onDelete(e.id)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
