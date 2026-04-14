export default function List() {
  const items = ["Táo", "Cam", "Xoài"];

  return (
    <div className="card">
      <h3>Danh sách</h3>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}