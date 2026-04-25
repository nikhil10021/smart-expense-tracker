import { useContext } from "react"
import { ExpenseContext } from "../context/ExpenseContext"

function Dashboard() {

  const { expenses, goal } = useContext(ExpenseContext)

  const totalSpent = expenses.reduce((sum, exp) => {
    return sum + exp.amount
  }, 0)

  const remaining = goal - totalSpent

  return (
    <div>

      <h2>Dashboard</h2>

      <h3>Total Expenses: ₹{totalSpent}</h3>

      <h3>Saving Goal: ₹{goal}</h3>

      <h3>Remaining: ₹{remaining}</h3>

      <h3>Expense Count: {expenses.length}</h3>

    </div>
  )
}

export default Dashboard