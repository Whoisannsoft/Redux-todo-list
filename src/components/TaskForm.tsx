import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/slices/toDoSlice";
import type { AppDispatch } from "../redux/store";

const TaskForm: React.FC = () => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const dispatch = useDispatch<AppDispatch>();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    
    if (title.trim() === "") {
      alert("Please enter a task title");
      return;
    }

    dispatch(addTask({
      title: title.trim(),
      description: description.trim(),
    }));

    setTitle("");
    setDescription("");
  };

  return (
    <div className="task-form">
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
              setTitle(e.target.value)
            }
            placeholder="Enter task title..."
            className="form-input"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => 
              setDescription(e.target.value)
            }
            placeholder="Enter task description..."
            className="form-textarea"
            rows={3}
          />
        </div>
        
        <button type="submit" className="submit-button">
          Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;
