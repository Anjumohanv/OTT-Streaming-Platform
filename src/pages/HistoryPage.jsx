import { useEffect, useState } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"

function HistoryPage() {
  const [items, setItems] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("token")
    axios.get("http://127.0.0.1:8000/api/history/", {
      headers: {
        Authorization: `Token ${token}`
      }
    }).then((res) => {
      setItems(res.data)
    })
  }, [])

  return (
    <div style={{ background: "#000", minHeight: "100vh", color: "white" }}>
      <Navbar />
      <div style={{ paddingTop: "100px", paddingLeft: "50px", paddingRight: "50px" }}>
        <h1 style={{ marginBottom: "20px" }}>Watch History</h1>
        {items.map((item) => (
          <div key={item.id} style={{ marginBottom: "15px", padding: "10px", background: "#111", borderRadius: "8px" }}>
            {item.movie.title}
          </div>
        ))}
      </div>
    </div>
  )
}

export default HistoryPage