import { Link } from "react-router-dom"

function Navbar() {
  console.log("Navbar Rendered")

  return (
    <nav style={{
      display: "flex",
      gap: "20px",
      padding: "20px",
      background: "#111",
      color: "white"
    }}>

      <Link to="/">Dashboard</Link>
      <Link to="/add-expense">Add Expense</Link>
      <Link to="/expenses">Expenses</Link>
      <Link to="/goals">Goals</Link>
      <Link to="/reports">Reports</Link>

    </nav>
  )
}
export default Navbar