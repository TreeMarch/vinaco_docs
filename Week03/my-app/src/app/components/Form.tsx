"use client";
import React, { useState } from "react";
import { Button, Input } from "antd";

interface FormTaskProps {
  addNewTask: (title: string, description: string) => void;
}

const Form = ({ addNewTask }: FormTaskProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    addNewTask(title, description);
    setTitle("");
    setDescription("");
  };
  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          type="text"
          placeholder="Title"
          size="large"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          type="text"
          placeholder="Description"
          size="large"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button htmlType="submit" type="primary" size="large">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default Form;
