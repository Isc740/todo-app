import { ListGroup } from "react-bootstrap";
import type { ITask } from "../App";
import Task from "./Task";

interface TaskListProps {
  tasks: ITask[]
  onDelete: (id: number) => void;
}

export default function TaskList({ tasks, onDelete }: TaskListProps) {
  return (
    <ListGroup>
      {tasks.map((t) => (
        <Task task={t} onDelete={onDelete}></Task>
      ))}
    </ListGroup>
  )
}
