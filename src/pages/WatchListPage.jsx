import { useEffect, useState } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"
import { useNavigate } from "react-router-dom"

function WatchListPage() {
  const [items, setItems] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")

    axios
      .get("http://127.0.0.1:8000/api/watchlist/", {
        headers: {
          Authorization: `Token ${token}`
        }
      })
      .then((res) => {
        setItems(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <div
      style={{
        background: "#000",
        minHeight: "100vh",
        color: "white"
      }}
    >
      <Navbar />

      <div
        style={{
          paddingTop: "100px",
          paddingLeft: "50px",
          paddingRight: "50px",
          paddingBottom: "40px"
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>My Watchlist</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "18px"
          }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                navigate(`/movie/${item.movie.id}`, {
                  state: {
                    from: "/watchlist",
                    scrollPosition: window.scrollY
                  }
                })
              }
              style={{
                cursor: "pointer"
              }}
            >
              <img
                src={`http://127.0.0.1:8000${item.movie.thumbnail}`}
                alt={item.movie.title}
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  display: "block"
                }}
              />

              <p
                style={{
                  textAlign: "center",
                  marginTop: "8px",
                  color: "white"
                }}
              >
                {item.movie.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WatchListPage