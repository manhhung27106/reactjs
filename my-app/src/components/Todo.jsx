import { useState } from "react";

export default function Todo() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const addItem = () => {
    if (!text) return;
    setList([...list, { id: Date.now(), name: text }]);
    setText("");
  };

  const removeItem = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  return (
    <div className="card">
      <h3>Todo List</h3>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập..."
      />
      <button onClick={addItem}>Thêm</button>

      <ul>
        {list.map((item) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => removeItem(item.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}