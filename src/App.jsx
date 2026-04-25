import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import AddExpense from "./pages/AddExpense"
import ExpenseList from "./pages/ExpenseList"
import Goals from "./pages/Goals"
import Reports from "./pages/Reports"
import './App.css'
import Layout from "./components/Layout"

function App() {
  return (
    <BrowserRouter>

      <Layout>

        <Routes>

          <Route path="/" element={<Dashboard />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/reports" element={<Reports />} />

        </Routes>

      </Layout>

    </BrowserRouter>
  )
}
export default App
