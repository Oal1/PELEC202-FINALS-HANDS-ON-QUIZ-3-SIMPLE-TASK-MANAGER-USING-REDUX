import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../features/taskSlice";

import "./TaskInput.css";

function TaskInput() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();

  const handleAddTask = () => {
    if (task.trim() === "") {
      alert("Task cannot be empty");
      return;
    }

    dispatch(addTask(task));

    setTask("");
  };

  return (
    <div className="task-input">
      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={handleAddTask}>Add Task</button>
    </div>
  );
}

export default TaskInput;