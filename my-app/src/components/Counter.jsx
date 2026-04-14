import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h3>Counter</h3>
      <h2>{count}</h2>
      <button onClick={() => setCount(count - 1)}>Giảm</button>
      <button onClick={() => setCount(count + 1)}>Tăng</button>
    </div>
  );
}