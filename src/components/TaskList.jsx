import React, { useState } from "react";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { id: 1, taskName: "Learn React", isCompleted: false },
    { id: 2, taskName: "Practice Tailwind", isCompleted: false },
    { id: 3, taskName: "Build a Project", isCompleted: true },
  ]);

  // Function to mark a task as completed
  const markTaskDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isCompleted: true } : task
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold text-indigo-700 mb-6">
        ✅ Simple Task Manager
      </h1>

      <div className="w-full max-w-md">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            taskName={task.taskName}
            isCompleted={task.isCompleted}
            onMarkDone={() => markTaskDone(task.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
