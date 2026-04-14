import { useRef } from "react";

export default function Uncontrolled() {
  const ref = useRef();

  return (
    <div className="card">
      <h3>Uncontrolled</h3>
      <input ref={ref} placeholder="Nhập..." />
      <button onClick={() => alert(ref.current.value)}>
        Lấy dữ liệu
      </button>
    </div>
  );
}