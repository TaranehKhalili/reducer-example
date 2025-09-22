import { useState } from "react";
import type { TaskType } from "../App";

export default function TaskList({
  tasks,
  onEditTask,
}: {
  tasks: TaskType[];
  onEditTask: (editedTask: TaskType) => void;
}) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onEditTask={onEditTask}
        />
      ))}
    </ul>
  );
}

function TaskItem({
  task,
  onEditTask,
}: {
  task: TaskType;
  onEditTask: (editedTask: TaskType) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState("");

  const handleStartEdit = () => {
    setIsEditing(true);
    setTempText(task.text);
  };

  const handleSave = () => {
    const trimmedText = tempText.trim();
    
    if (trimmedText === "") {
      return; // Don't save empty text, stay in edit mode
    }
    
    if (trimmedText !== task.text) {
      onEditTask({ ...task, text: trimmedText });
    }
    
    setIsEditing(false);
    setTempText("");
  };

  const handleCancel = () => {
    setIsEditing(false);
    setTempText("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li>
      <input 
        type="checkbox" 
        checked={task.isCompleted} 
        onChange={() => onEditTask({ ...task, isCompleted: !task.isCompleted })} 
      />
      
      {isEditing ? (
        <>
          <input
            type="text"
            value={tempText}
            onChange={(e) => setTempText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter task text..."
            style={{ 
              border: tempText.trim() === "" ? '2px solid #ff6b6b' : '1px solid #ccc',
              outline: 'none'
            }}
          />
          <button type="button" onClick={handleSave}>
            Save
          </button>
          <button type="button" onClick={handleCancel}>
            Cancel
          </button>
        </>
      ) : (
        <button 
          type="button"
          onClick={handleStartEdit}
          style={{ 
            background: 'none', 
            border: 'none', 
            padding: 0, 
            cursor: 'pointer', 
            textAlign: 'left',
            fontSize: 'inherit',
            fontFamily: 'inherit',
            color: 'inherit'
          }}
          title="Click to edit"
        >
          {task.text}
        </button>
      )}
    </li>
  );
}