import { useEffect, useState } from "react";

export default function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const loadExpenses = async () => {
    const response = await fetch("http://localhost:5000/expenses");
    const data = await response.json();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const addExpense = async () => {
    if (!title || !amount) return;

    const newExpense = {
      title,
      amount: Number(amount),
    };

    await fetch("http://localhost:5000/expenses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newExpense),
    });

    setTitle("");
    setAmount("");
    loadExpenses();
  };

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div>
      <h1>💰 Expenses</h1>

      <input
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addExpense}>
        Add Expense
      </button>

      <h2>Total ₹{total}</h2>

      {expenses.map((expense) => (
        <div className="card" key={expense.id}>
          <h3>{expense.title}</h3>
          <p>₹{expense.amount}</p>
        </div>
      ))}
    </div>
  );
}