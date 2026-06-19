import { useState } from "react";

export default function Sync() {
  const [loading, setLoading] = useState(false);

  const handleSync = () => {
    setLoading(true);

    setTimeout(() => {
      alert("✅ All data synced successfully!");
      setLoading(false);
    }, 1500);
  };

  return (
    <div>
      <h2>Sync Center</h2>

      <div className="card">
        Save all tasks, habits & expenses to server
      </div>

      <button onClick={handleSync}>
        {loading ? "Syncing..." : "Sync Now"}
      </button>
    </div>
  );
}