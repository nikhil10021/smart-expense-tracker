import { useContext, useState } from "react"
import { ExpenseContext } from "../context/ExpenseContext"
import ExpenseCard from "../components/ExpenseCard"

function ExpenseList() {

  const { expenses, setExpenses } = useContext(ExpenseContext)

  const [minAmount, setMinAmount] = useState("")

  function handleDelete(id) {

    const filtered = expenses.filter((exp) => exp.id !== id)

    setExpenses(filtered)
  }

  const filteredExpenses = expenses.filter((exp) => {
    if (!minAmount) return true
    return exp.amount >= Number(minAmount)
  })

  return (
    <div>

      <h2>Expense List</h2>

      <input
        placeholder="Filter min amount"
        value={minAmount}
        onChange={(e) => setMinAmount(e.target.value)}
      />

      {
        filteredExpenses.map((exp) => (
          <ExpenseCard
            key={exp.id}
            exp={exp}
            onDelete={handleDelete}
          />
        ))
      }

    </div>
  )
}

export default ExpenseList