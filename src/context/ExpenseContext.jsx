import { createContext, useState, useEffect } from "react"

export const ExpenseContext = createContext()

function ExpenseProvider({ children }) {

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses")
    return saved ? JSON.parse(saved) : []
  })

  const [goal, setGoal] = useState(() => {
    const saved = localStorage.getItem("goal")
    return saved ? JSON.parse(saved) : 0
  })

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses))
  }, [expenses])

  useEffect(() => {
    localStorage.setItem("goal", JSON.stringify(goal))
  }, [goal])

  return (
    <ExpenseContext.Provider value={{
      expenses,
      setExpenses,
      goal,
      setGoal
    }}>
      {children}
    </ExpenseContext.Provider>
  )
}

export default ExpenseProvider