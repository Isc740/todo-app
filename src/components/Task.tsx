import { Button, ListGroup } from "react-bootstrap";
import type { ITask } from "../App";
import { TrashIcon } from "@phosphor-icons/react";

interface TaskProps {
  task: ITask;
  onDelete: (id: number) => void;
}

export default function Task({ task, onDelete }: TaskProps) {
  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center" key={task.id}>
      <div>{task.id} - {task.name}</div>
      <Button variant="outline-danger" className="d-flex align-items-center" onClick={() => { onDelete(task.id) }}><TrashIcon size={24} fontWeight={150} /></Button>
    </ListGroup.Item>
  )
}
