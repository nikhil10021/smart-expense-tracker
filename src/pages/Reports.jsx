import { useContext } from "react"
import { ExpenseContext } from "../context/ExpenseContext"

function Reports() {

  const { expenses } = useContext(ExpenseContext)

  const total = expenses.reduce((s, e) => s + e.amount, 0)

  return (
    <div>

      <h2>Reports</h2>

      <h3>Total: ₹{total}</h3>

      {
        expenses.map(exp => (
          <div key={exp.id}>
            <div style={{
              background: "teal",
              height: "20px",
              width: exp.amount / 10
            }} />
            {exp.title}
          </div>
        ))
      }

    </div>
  )
}

export default Reports