import TaskForm from "./TaskForm";
import TaskList from "./TaskList";

const TodoApp: React.FC = () => {
  return (
    <div className="todo-app">
      <header className="app-header">
        <h1>📝 Todo List App</h1>
        <p>Manage your tasks with Redux Toolkit</p>
      </header>
      
      <main className="app-main">
        <TaskForm />
        <TaskList />
      </main>
      
      <footer className="app-footer">
        <p>Built with React, Redux Toolkit, and TypeScript</p>
      </footer>
    </div>
  );
};

export default TodoApp;
