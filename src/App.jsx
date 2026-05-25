import "./App.scss"
import { useState, useEffect } from "react"

function App() {

  const [number, setNumber] = useState(0)

  const increase = () => {
    setNumber(number + 1)
  }

  const decrease = () => {
    setNumber(number - 1)
  }

  const reset = () => {
    setNumber(0)
  }

  useEffect(() => {
    localStorage.setItem("counter", number)
  }, [number])

  useEffect(() => {

    const savedCounter = localStorage.getItem("counter")

    if (savedCounter) {
      setNumber(Number(savedCounter))
    }

  }, [])

  return (
    <div className="counter">

      <h1>Counter</h1>

      <div className="counter-box">

        <button onClick={decrease}>
          - Sub
        </button>

        <h2>{number}</h2>

        <button onClick={increase}>
          + Add
        </button>

      </div>

      <button onClick={reset}>
        Reset
      </button>

    </div>
  )
}

export default App