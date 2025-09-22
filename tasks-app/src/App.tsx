
import AddTask from './components/AddTask'
import './App.css'
import { useState } from 'react'
import { generateId } from './utils';
import TaskList from './components/TaskList';

export type TaskType = {
  id: string;
  text: string;
  isCompleted: boolean;
}

function App() {
  const [tasks, setTasks]=useState<TaskType []>([])

  const handleAddTask = (text: string) => {
    setTasks([...tasks, {id: generateId(), text, isCompleted: false} ])
  }

  const handleEditTask = (editedTask: TaskType) => {
    setTasks(tasks.map(task => task.id === editedTask.id ? editedTask : task))
  }

  return (
    <>
      <h1>Tasks App</h1>
      <AddTask onAddTask={handleAddTask} />
      <TaskList tasks={tasks} onEditTask={handleEditTask}/>
    </>
  )
}

export default App
