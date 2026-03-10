import { useState } from 'react'
import Pomodoro from "./pomodoro.tsx"
import "./App.css"

function App(){

    type task = {
    id:string
    descricao:string,
    feito:boolean,
};

const [tasks,setTasks] = useState<task[]>([])
const [input,setInput] = useState("")

function addTask(){
    if(input.trim() === ""){
        return
    }
    const novaTask = {
        id: crypto.randomUUID(),
        descricao:input,
        feito:false,
    }
    setTasks([...tasks, novaTask])
    setInput("")
}

function clickEnter(event: React.KeyboardEvent<HTMLInputElement>){
    if (event.key === "Enter") {
    addTask()
  }
}
function removeTask(idRemov: string){
   setTasks(tasks.filter(task => task.id !== idRemov)) 
}
function toggleTask(id: string){
   setTasks(
      tasks.map(task =>
         task.id === id
         ? {...task, feito: !task.feito}
         : task
      )
   )
}
   return(
  <div className="card">

    <div className="pomodoro">
      <Pomodoro />
    </div>

    <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={clickEnter}
      placeholder="Digite uma tarefa..."
    />

    <button onClick={addTask}>
      Adicionar
    </button>

    {tasks.map(task => (
      <div key={task.id} className="task">

        <span
          onClick={() => toggleTask(task.id)}
          style={{
            textDecoration: task.feito ? "line-through" : "none"
          }}
        >
          {task.descricao}
        </span>

        <button
          className="remove-btn"
          onClick={() => removeTask(task.id)}
        >
          remover
        </button>

      </div>
    ))}

  </div>
)
}

export default App
