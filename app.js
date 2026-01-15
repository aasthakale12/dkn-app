import { useEffect, useState } from "react";

function App() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/knowledge")
      .then((res) => res.json())
      .then((data) => setItems(data))
      .catch((err) => console.error("Error loading knowledge:", err));
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h1>Digital Knowledge Network</h1>
      <h2>Knowledge Items</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong> – {item.category} (owner: {item.owner})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
