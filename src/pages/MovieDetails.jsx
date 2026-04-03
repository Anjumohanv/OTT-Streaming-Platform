import { useEffect, useState } from "react"
import axios from "axios"
import { useParams, useNavigate, useLocation } from "react-router-dom"

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)

    axios
      .get(`http://127.0.0.1:8000/api/movies/${id}/`)
      .then((res) => {
        setMovie(res.data)
      })
      .catch((err) => {
        console.log("Movie details error:", err)
      })

    const token = localStorage.getItem("token")

    if (token) {
      axios.post(
        `http://127.0.0.1:8000/api/history/add/${id}/`,
        {},
        {
          headers: {
            Authorization: `Token ${token}`
          }
        }
      )
      .then((res) => {
        console.log("History added:", res.data)
      })
      .catch((err) => {
        console.log("History error:", err)
      })
    }
  }, [id])

  const handleWatchlist = async () => {
    const token = localStorage.getItem("token")

    try {
      const res = await axios.post(
        `http://127.0.0.1:8000/api/watchlist/toggle/${id}/`,
        {},
        {
          headers: {
            Authorization: `Token ${token}`
          }
        }
      )

      alert(res.data.message)
    } catch (error) {
      console.log("Watchlist error:", error)
      alert("Watchlist update failed")
    }
  }

  if (!movie) {
    return (
      <div
        style={{
          background: "#000000",
          minHeight: "100vh",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        Loading...
      </div>
    )
  }

  return (
    <div
      style={{
        background: "#000000",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        padding: "20px",
        boxSizing: "border-box"
      }}
    >
      <video
        controls
        autoPlay
        style={{
          width: "650px",
          maxWidth: "85%",
          height: "380px",
          objectFit: "cover",
          borderRadius: "12px",
          background: "#000",
          display: "block",
          margin: "0 auto 25px auto",
          boxShadow: "0 0 20px rgba(0,0,0,0.6)"
        }}
      >
        <source
          src={`http://127.0.0.1:8000${movie.video}`}
          type="video/mp4"
        />
      </video>

      <div
        style={{
          display: "flex",
          gap: "15px",
          justifyContent: "center",
          alignItems: "center",
          flexWrap: "wrap"
        }}
      >
        <button
          onClick={handleWatchlist}
          style={{
            background: "#E50914",
            color: "white",
            border: "none",
            padding: "12px 28px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          Add / Remove Watchlist
        </button>

        <button
          onClick={() => {
            navigate(location.state?.from || "/home", {
              state: {
                scrollPosition: location.state?.scrollPosition || 0
              }
            })
          }}
          style={{
            background: "#333",
            color: "white",
            border: "none",
            padding: "12px 28px",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          Back
        </button>
      </div>
    </div>
  )
}

export default MovieDetails