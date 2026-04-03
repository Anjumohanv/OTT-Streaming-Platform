import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        email,
        password
      })

      localStorage.setItem("token", res.data.token)
      localStorage.setItem("username", res.data.username)

      navigate("/home")
    } catch (err) {
      alert("Invalid email or password")
      console.log(err)
    }
  }

  return (
    <div
      style={{
        background: "#000",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "400px",
          background: "rgba(20,20,20,0.95)",
          padding: "40px",
          borderRadius: "10px"
        }}
      >
        <h1 style={{ color: "white", marginBottom: "30px" }}>Sign In</h1>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "15px",
              background: "#333",
              border: "none",
              borderRadius: "5px",
              color: "white"
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "14px",
              marginBottom: "20px",
              background: "#333",
              border: "none",
              borderRadius: "5px",
              color: "white"
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#E50914",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Sign In
          </button>
        </form>

        <p style={{ color: "#aaa", marginTop: "20px" }}>
          New user?{" "}
          <Link to="/signup" style={{ color: "white" }}>
            Sign up now
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login