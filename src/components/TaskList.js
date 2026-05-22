import { useSelector } from "react-redux";

import "./TaskList.css";

function TaskList() {
  const tasks = useSelector((state) => state.tasks.taskList);

  return (
    <div className="task-list">
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p>No tasks added</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>{task}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;