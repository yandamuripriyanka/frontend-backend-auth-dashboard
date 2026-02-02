import { useEffect, useState } from "react";
import api from "../api/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api.get("/tasks").then(res => setTasks(res.data));
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {tasks.map(t => (
        <div key={t._id}>{t.title}</div>
      ))}
    </div>
  );
}
