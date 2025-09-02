import React from "react";

const TaskItem = ({ taskName, isCompleted, onMarkDone }) => {
  return (
    <div className="flex items-center justify-between bg-white shadow-md rounded-lg p-3 mb-3 border border-gray-200">
      {/* Task Name */}
      <span
        className={`text-lg font-medium ${
          isCompleted ? "text-green-600 line-through" : "text-red-600"
        }`}
      >
        {taskName} {isCompleted ? "✅" : "❌"}
      </span>

      {/* Mark as Done Button (only show if not completed) */}
      {!isCompleted && (
        <button
          onClick={onMarkDone}
          className="bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition"
        >
          Mark as Done
        </button>
      )}
    </div>
  );
};

export default TaskItem;
