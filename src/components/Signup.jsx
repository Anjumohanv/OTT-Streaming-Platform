import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

function Signup() {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSignup = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register/", {
        username,
        email,
        password,
      })

      localStorage.setItem("token", res.data.token)
      localStorage.setItem("username", res.data.username)
      navigate("/home")
    } catch (error) {
      alert("Signup failed")
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#000",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "380px",
          background: "rgba(20,20,20,0.95)",
          padding: "50px",
          borderRadius: "8px",
          color: "white"
        }}
      >
        <h1 style={{ marginBottom: "30px" }}>Sign Up</h1>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{
              width: "100%",
              padding: "16px",
              marginBottom: "18px",
              background: "#333",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "16px",
              marginBottom: "18px",
              background: "#333",
              color: "white",
              border: "none",
              borderRadius: "5px"
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "16px",
              marginBottom: "25px",
              background: "#333",
              color: "white",
              border: "none",
              borderRadius: "5px"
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
              cursor: "pointer"
            }}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signup