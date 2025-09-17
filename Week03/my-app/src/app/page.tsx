"use client";
import Form from "./components/Form";
import ListData from "./components/ListData";
import { Task } from "../../interface/Task";
import { useState } from "react";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const addTask = (title: string, description: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      description,
    };
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <div className="w-96 mx-auto ">
      <h1 className="text-2xl font-bold uppercase text-center py-6">
        task management
      </h1>
      <Form addNewTask={addTask} />
      <ListData tasks={tasks} />
    </div>
  );
}
