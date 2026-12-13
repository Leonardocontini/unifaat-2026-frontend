import { useState } from "react";
import type { Task, Filter } from "./types";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";

type Props = Record<string, never>;

function App(_props: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  const pendingCount = tasks.filter((task) => !task.isDone).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return !task.isDone;
    }
    if (filter === "done") {
      return task.isDone;
    }
    return true;
  });

  function handleAdd(name: string) {
    setTasks((current) => [
      ...current,
      { id: Date.now(), name, isDone: false },
    ]);
  }

  function handleToggle(id: number) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  }

  function handleDelete(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function handleFilterAll() {
    setFilter("all");
  }

  function handleFilterPending() {
    setFilter("pending");
  }

  function handleFilterDone() {
    setFilter("done");
  }

  return (
    <div>
      <h1>To-Do</h1>
      <p>{pendingCount} pendente(s)</p>
      <TaskForm onAdd={handleAdd} />
      <div>
        <button type="button" onClick={handleFilterAll}>
          Todas
        </button>
        <button type="button" onClick={handleFilterPending}>
          Pendentes
        </button>
        <button type="button" onClick={handleFilterDone}>
          Feitas
        </button>
      </div>
      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
