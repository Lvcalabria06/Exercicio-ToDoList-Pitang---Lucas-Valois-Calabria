import { useState, useEffect } from "react"

export default function Pomodoro(){

  const focusTime = 25 * 60
  const shortBreakTime = 5 * 60
  const longBreakTime = 15 * 60

  const [time, setTime] = useState(focusTime)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState<"focus" | "short" | "long">("focus")

  useEffect(() => {

    if (!isRunning) return

    const interval = setInterval(() => {
      setTime(prev => {
        if (prev <= 0) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)

  }, [isRunning])

  function changeMode(newMode: "focus" | "short" | "long") {

    setIsRunning(false)
    setMode(newMode)

    if (newMode === "focus") {
      setTime(focusTime)
    }

    if (newMode === "short") {
      setTime(shortBreakTime)
    }

    if (newMode === "long") {
      setTime(longBreakTime)
    }
  }

  function formatTime(seconds: number){

    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60

    return `${minutes}:${secs.toString().padStart(2,"0")}`
  }

  return(
    <div>

      <div style={{marginBottom:"20px"}}>

        <button onClick={() => changeMode("focus")}>
          Focus
        </button>

        <button onClick={() => changeMode("short")}>
          Short Break
        </button>

        <button onClick={() => changeMode("long")}>
          Long Break
        </button>

      </div>

      <h1>{formatTime(time)}</h1>

      <button onClick={() => setIsRunning(true)}>
        Start
      </button>

      <button onClick={() => setIsRunning(false)}>
        Pause
      </button>

    </div>
  )

}