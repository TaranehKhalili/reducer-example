
import AddTask from './components/AddTask'
import './App.css'
import { useReducer } from 'react'
import { generateId } from './utils';
import TaskList from './components/TaskList';

export type TaskType = {
  id: string;
  text: string;
  isCompleted: boolean;
}

// Action types
type TaskAction = 
  | { type: 'ADD_TASK'; payload: { text: string } }
  | { type: 'EDIT_TASK'; payload: { task: TaskType } }
  | { type: 'DELETE_TASK'; payload: { id: string } }
  | { type: 'TOGGLE_TASK'; payload: { id: string } };

// Reducer function
function tasksReducer(state: TaskType[], action: TaskAction): TaskType[] {
  switch (action.type) {
    case 'ADD_TASK':
      return [
        ...state,
        {
          id: generateId(),
          text: action.payload.text,
          isCompleted: false
        }
      ];
    
    case 'EDIT_TASK':
      return state.map(task => 
        task.id === action.payload.task.id 
          ? action.payload.task 
          : task
      );
    
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload.id);
    
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, isCompleted: !task.isCompleted }
          : task
      );
    
    default:
      return state;
  }
}

function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, []);

  const handleAddTask = (text: string) => {
    dispatch({ type: 'ADD_TASK', payload: { text } });
  };

  const handleEditTask = (editedTask: TaskType) => {
    dispatch({ type: 'EDIT_TASK', payload: { task: editedTask } });
  };

  const handleDeleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: { id } });
  };

  const handleToggleTask = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: { id } });
  };

  return (
    <>
      <h1>Tasks App</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList 
        tasks={tasks} 
        onEditTask={handleEditTask}
        onDeleteTask={handleDeleteTask}
        onToggleTask={handleToggleTask}
      />
    </>
  )
}

export default App
