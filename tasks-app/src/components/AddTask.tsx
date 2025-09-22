import { useState } from "react"

export default function AddTask({onAddTask}: {onAddTask: (text:string) => void}) {
    const [text, setText] = useState('')

    const addTask = () => {
        onAddTask(text);
        setText('');
    }
    
    return (
        <div>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
            <button type="button" onClick={addTask}>Add Task</button>
        </div>
    )
}