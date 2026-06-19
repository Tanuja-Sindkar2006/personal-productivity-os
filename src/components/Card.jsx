export default function Card({ title, value, icon }) {
  return (
    <div className="card">
      <h3>{icon} {title}</h3>
      <h1>{value}</h1>
    </div>
  );
}