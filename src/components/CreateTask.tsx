import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { PlusCircleIcon } from "@phosphor-icons/react";

interface CreateTaskProps {
  onAddTask: (text: string) => void;
}

export default function CreateTask({ onAddTask }: CreateTaskProps) {
  const [input, setInput] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onAddTask(input);
    setInput("");
  }

  return (
    <>
      <Form onSubmit={handleSubmit} className="mb-5">
        <Form.Group className="d-flex align-items-center gap-3">
          <Form.Control type="text" placeholder="Task name" value={input} onChange={(e) => setInput(e.target.value)} />
          <Button variant="outline-success" type="submit" className="d-flex align-items-center"><PlusCircleIcon size={24} /></Button>
        </Form.Group>
      </Form>
    </>
  )
}
