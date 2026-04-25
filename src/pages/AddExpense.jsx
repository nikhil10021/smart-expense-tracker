import { useState, useContext } from "react"
import { ExpenseContext } from "../context/ExpenseContext"

function AddExpense() {

  const { expenses, setExpenses } = useContext(ExpenseContext)

  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")

  function handleAddExpense() {

    const newExpense = {
      id: Date.now(),
      title,
      amount: Number(amount)
    }

    setExpenses([...expenses, newExpense])

    setTitle("")
    setAmount("")
  }

  return (
    <div>

      <h2>Add Expense</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleAddExpense}>
        Add
      </button>

    </div>
  )
}

export default AddExpense