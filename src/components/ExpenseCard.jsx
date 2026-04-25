function ExpenseCard({ exp, onDelete }) {

  return (
    <div style={{
      border: "1px solid gray",
      padding: "10px",
      marginBottom: "10px"
    }}>

      <h4>{exp.title}</h4>

      <p>₹{exp.amount}</p>

      <button onClick={() => onDelete(exp.id)}>
        Delete
      </button>

    </div>
  )
}

export default ExpenseCard