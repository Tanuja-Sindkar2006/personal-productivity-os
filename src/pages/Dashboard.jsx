import { useEffect, useState } from "react";
import Card from "../components/Card";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [habits, setHabits] = useState([]);
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const taskRes = await fetch("http://localhost:5000/tasks");
      const habitRes = await fetch("http://localhost:5000/habits");
      const expenseRes = await fetch("http://localhost:5000/expenses");

      const taskData = await taskRes.json();
      const habitData = await habitRes.json();
      const expenseData = await expenseRes.json();

      setTasks(taskData);
      setHabits(habitData);
      setExpenses(expenseData);
    } catch (error) {
      console.log("Error loading data:", error);
    }
  };

  const pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "done"
  ).length;

  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div>
      <h1>🏠 Dashboard</h1>

      <div className="dashboard-grid">

        <Card
          title="Total Tasks"
          value={tasks.length}
          icon="📋"
        />

        <Card
          title="Pending Tasks"
          value={pendingTasks}
          icon="⏳"
        />

        <Card
          title="Completed Tasks"
          value={completedTasks}
          icon="✅"
        />

        <Card
          title="Habits"
          value={habits.length}
          icon="🔥"
        />

        <Card
          title="Total Expenses"
          value={`₹${totalExpenses}`}
          icon="💰"
        />

      </div>
    </div>
  );
}