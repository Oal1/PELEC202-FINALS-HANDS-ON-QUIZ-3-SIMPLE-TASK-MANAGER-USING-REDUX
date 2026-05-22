import "./App.css";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskInput />
      <TaskList />
    </div>
  );
}

export default App;