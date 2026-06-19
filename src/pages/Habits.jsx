
import { useEffect, useState } from "react";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [habitName, setHabitName] = useState("");

  const loadHabits = async () => {
    const response = await fetch("http://localhost:5000/habits");
    const data = await response.json();
    setHabits(data);
  };

  useEffect(() => {
    loadHabits();
  }, []);

  const addHabit = async () => {
    if (!habitName.trim()) return;

    const newHabit = {
      title: habitName,
      streak: 0,
    };

    await fetch("http://localhost:5000/habits", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newHabit),
    });

    setHabitName("");
    loadHabits();
  };

  return (
    <div>
      <h1>🔥 Habits Tracker</h1>

      <input
        type="text"
        placeholder="Habit Name"
        value={habitName}
        onChange={(e) => setHabitName(e.target.value)}
      />

      <button onClick={addHabit}>
        Add Habit
      </button>

      {habits.map((habit) => (
        <div className="card" key={habit.id}>
          <h3>{habit.title}</h3>
          <p>🔥 Streak: {habit.streak}</p>
        </div>
      ))}
    </div>
  );
}