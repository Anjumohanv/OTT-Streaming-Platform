// Home.jsx

import { useEffect, useState } from "react"
import axios from "axios"
import MovieRow from "../components/MovieRow"
import Navbar from "../components/Navbar"
import { useLocation, useNavigate } from "react-router-dom"

function Home() {
  const [trendingMovies, setTrendingMovies] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [malayalamMovies, setMalayalamMovies] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [avatarMovie, setAvatarMovie] = useState(null)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (location.state?.scrollPosition !== undefined) {
      setTimeout(() => {
        window.scrollTo(0, location.state.scrollPosition)
      }, 100)
    }
  }, [location])

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/movies/")
      .then((res) => {
        const movieList = Array.isArray(res.data)
          ? res.data
          : res.data.results || []

        const normalize = (text) =>
          (text || "").toLowerCase().replace(/[^a-z0-9]/g, "")

        setTrendingMovies(
          movieList.filter((movie) =>
            [
              "adifferentman",
              "avatar",
              "civilwar",
              "monkeyman",
              "trap",
              "troll",
              "megan"
            ].includes(normalize(movie.title))
          )
        )

        setPopularMovies(
          movieList.filter((movie) =>
            [
              "batman",
              "darkknight",
              "joker",
              "spiderman",
              "hulk",
              "matrix",
              "gladiator"
            ].includes(normalize(movie.title))
          )
        )

        setMalayalamMovies(
          movieList.filter((movie) =>
            [
              "bangloredays",
              "bangloredyas",
              "drishyam",
              "hridayam",
              "kumbalanginights",
              "minnalmurali",
              "premalu",
              "ustadhotel"
            ].includes(normalize(movie.title))
          )
        )

        setTopRatedMovies(
          movieList.filter((movie) =>
            [
              "fightclub",
              "inception",
              "interstellar",
              "intersellar",
              "life",
              "oppenheimer",
              "shawshank",
              "spellbound"
            ].includes(normalize(movie.title))
          )
        )

        const avatar = movieList.find(
          (movie) => normalize(movie.title) === "avatar"
        )
        setAvatarMovie(avatar)
      })
      .catch((err) => {
        console.log("API ERROR:", err)
      })
  }, [])

  return (
    <div
      style={{
        backgroundColor: "#000000",
        minHeight: "100vh",
        width: "100vw",
        overflowX: "hidden",
        color: "white"
      }}
    >
      <Navbar />

      <div style={{ paddingTop: "80px" }}>
        <div
          style={{
            width: "100%",
            height: "500px",
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.9), rgba(0,0,0,0.2)), url('http://127.0.0.1:8000/media/posters/avatar.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "center",
            paddingLeft: "80px"
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "70px",
                marginBottom: "20px"
              }}
            >
              Avatar
            </h1>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "25px",
                color: "#dddddd",
                maxWidth: "500px",
                lineHeight: "30px"
              }}
            >
              Experience the epic science fiction adventure on Pandora.
            </p>

            <button
              onClick={() => {
                if (avatarMovie) {
                  navigate(`/movie/${avatarMovie.id}`, {
                    state: {
                      scrollPosition: window.scrollY
                    }
                  })
                }
              }}
              style={{
                backgroundColor: "#E50914",
                color: "white",
                border: "none",
                padding: "14px 30px",
                borderRadius: "5px",
                fontSize: "18px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              ▶ Play Video
            </button>
          </div>
        </div>

        <div style={{ padding: "30px 50px" }}>
          <MovieRow title="Trending Movies" movies={trendingMovies} />
          <MovieRow title="Popular Movies" movies={popularMovies} />
          <MovieRow title="Malayalam Movies" movies={malayalamMovies} />
          <MovieRow title="Top Rated Movies" movies={topRatedMovies} />
        </div>
      </div>
    </div>
  )
}

export default Home