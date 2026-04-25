import { useContext, useState } from "react"
import { ExpenseContext } from "../context/ExpenseContext"

function Goals() {

  const { goal, setGoal } = useContext(ExpenseContext)

  const [input, setInput] = useState("")

  function handleSetGoal() {
    setGoal(Number(input))
    setInput("")
  }

  return (
    <div>

      <h2>Set Saving Goal</h2>

      <input
        placeholder="Enter goal amount"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleSetGoal}>
        Set Goal
      </button>

      <h3>Current Goal: ₹{goal}</h3>

    </div>
  )
}

export default Goals