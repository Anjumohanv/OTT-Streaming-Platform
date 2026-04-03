import { useState } from "react"
import { useNavigate } from "react-router-dom"

function MovieCard({ movie }) {
  const navigate = useNavigate()
  const [showFull, setShowFull] = useState(false)

  const description = movie.description || "Watch now on OTT Platform"
  const shortDescription =
    description.length > 60 ? description.slice(0, 60) + "..." : description

  return (
    <div
      onClick={() =>
        navigate(`/movie/${movie.id}`, {
          state: {
            from: "/home",
            scrollPosition: window.scrollY
          }
        })
      }
      style={{
        cursor: "pointer"
      }}
    >
      <img
        src={`http://127.0.0.1:8000${movie.thumbnail}`}
        alt={movie.title}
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
          color: "white",
          fontSize: "14px",
          textAlign: "center",
          marginTop: "8px",
          fontWeight: "bold"
        }}
      >
        {movie.title}
      </p>

      <p
        style={{
          color: "#aaa",
          fontSize: "12px",
          textAlign: "center",
          marginTop: "4px",
          lineHeight: "18px"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {showFull ? description : shortDescription}

        {description.length > 60 && (
          <span
            onClick={() => setShowFull(!showFull)}
            style={{
              color: "#d1a7a9",
              marginLeft: "6px",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            {showFull ? "Read Less" : "Read More"}
          </span>
        )}
      </p>
    </div>
  )
}

function MovieRow({ title, movies = [] }) {
  return (
    <div
      style={{
        padding: "0 60px",
        marginBottom: "40px"
      }}
    >
      <h2
        style={{
          color: "white",
          fontSize: "28px",
          marginBottom: "20px"
        }}
      >
        {title}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "18px"
        }}
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  )
}

export default MovieRow