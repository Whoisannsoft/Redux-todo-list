import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { editTask, deleteTask } from "../redux/slices/toDoSlice";
import type { RootState, AppDispatch } from "../redux/store";

interface Task {
  id: number;
  title: string;
  description: string;
}

const TaskItem: React.FC<{ task: Task }> = ({ task }) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editTitle, setEditTitle] = useState<string>(task.title);
  const [editDescription, setEditDescription] = useState<string>(task.description);
  const dispatch = useDispatch<AppDispatch>();

  const handleSaveEdit = (): void => {
    if (editTitle.trim() === "") {
      alert("Please enter a task title");
      return;
    }

    dispatch(editTask({
      id: task.id,
      title: editTitle.trim(),
      description: editDescription.trim(),
    }));

    setIsEditing(false);
  };

  const handleCancelEdit = (): void => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  };

  const handleDelete = (): void => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      dispatch(deleteTask(task.id));
    }
  };

  return (
    <div className="task-item">
      {isEditing ? (
        <div className="edit-form">
          <input
            type="text"
            value={editTitle}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
              setEditTitle(e.target.value)
            }
            className="edit-input"
            placeholder="Task title..."
          />
          <textarea
            value={editDescription}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
              setEditDescription(e.target.value)
            }
            className="edit-textarea"
            placeholder="Task description..."
            rows={2}
          />
          <div className="edit-buttons">
            <button onClick={handleSaveEdit} className="save-button">
              Save
            </button>
            <button onClick={handleCancelEdit} className="cancel-button">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="task-content">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div className="task-actions">
            <button 
              onClick={() => setIsEditing(true)} 
              className="edit-button"
            >
              Edit
            </button>
            <button 
              onClick={handleDelete} 
              className="delete-button"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const TaskList: React.FC = () => {
  const tasks = useSelector((state: RootState) => state.toDo.tasks);

  if (tasks.length === 0) {
    return (
      <div className="task-list">
        <h2>Your Tasks</h2>
        <p className="no-tasks">No tasks yet. Add your first task above!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2>Your Tasks ({tasks.length})</h2>
      <div className="tasks-container">
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default TaskList;
