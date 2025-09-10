import { useState } from 'react';
import { Container } from 'react-bootstrap';
import CreateTask from './components/CreateTask'
import TaskList from './components/TaskList';

import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

export interface ITask {
  id: number;
  name: string;
  date: number;
}

function App() {
  const [tasks, setTasks] = useState<ITask[]>([]);

  const addTask = (text: string) => {
    const newTask: ITask = {
      id: tasks[tasks.length - 1] ? tasks[tasks.length - 1].id + 1 : 1,
      name: text,
      date: Date.now(),
    }
    setTasks((prev) => [...prev, newTask]);
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <Container className="d-flex flex-column justify-content-center align-items center border rounded p-4 my-3 bg-white"
      style={{ maxWidth: "700px" }}
    >
      <h1 className="text-center mb-4">Todo App</h1>
      <CreateTask onAddTask={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask} />
    </Container>
  )
}

export default App
