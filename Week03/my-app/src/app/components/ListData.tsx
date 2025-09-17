import React from "react";
import { Task } from "../../../interface/Task";

interface ListDataProps {
  tasks: Task[];
}

const Reputation = ({ tasks }: ListDataProps) => {
  return (
    <div>
      <h1 className="text-2xl font-bold uppercase text-center py-6">
        reputation
      </h1>
      {tasks.length === 0 ? (
        <p>chua co danh sach</p>
      ) : (
        <ul>
          {tasks.map((task) => {
            return (
              <li key={task.id}>
                <strong>{task.title}:</strong> {task.description}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

export default Reputation;
