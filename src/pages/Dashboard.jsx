import { useContext } from "react"
import { ExpenseContext } from "../context/ExpenseContext"

function Dashboard() {

  const { expenses, goal } = useContext(ExpenseContext)

  const totalSpent = expenses.reduce((sum, exp) => {
    return sum + exp.amount
  }, 0)

  const remaining = goal - totalSpent

  // Edge case: expenses hain but amount 0 hai
  const hasZeroAmountExpense = expenses.some(exp => exp.amount === 0)

  return (
    <div>

      <h2>Dashboard</h2>

      {expenses.length === 0 ? (
        <h3>No expenses yet! Add your first expense 🎉</h3>

      ) : hasZeroAmountExpense ? (
        <div>
          <h3>⚠️ You have an expense with ₹0 amount!</h3>
          <h3>Total Expenses: ₹{totalSpent}</h3>
          <h3>Saving Goal: ₹{goal}</h3>
          <h3>Remaining: ₹{remaining}</h3>
          <h3>Expense Count: {expenses.length}</h3>
        </div>

      ) : (
        <div>
          <h3>Total Expenses: ₹{totalSpent}</h3>
          <h3>Saving Goal: ₹{goal}</h3>
          <h3>Remaining: ₹{remaining}</h3>
          <h3>Expense Count: {expenses.length}</h3>
        </div>
      )}

    </div>
  )
}

export default Dashboard