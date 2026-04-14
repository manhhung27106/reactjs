import { useState } from "react";

export default function Controlled() {
  const [name, setName] = useState("");

  return (
    <div className="card">
      <h3>Controlled Input</h3>
      <input
        placeholder="Nhập tên..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Kết quả: {name}</p>
    </div>
  );
}