import { useState } from "react"
import axios from "axios"
import Navbar from "../components/Navbar"

function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleChangePassword = async (e) => {
    e.preventDefault()

    if (!oldPassword || !newPassword || !confirmPassword) {
      alert("Please fill all fields")
      return
    }

    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match")
      return
    }

    try {
      const token = localStorage.getItem("token")

      const res = await axios.post(
        "http://127.0.0.1:8000/api/change-password/",
        {
          old_password: oldPassword,
          new_password: newPassword
        },
        {
          headers: {
            Authorization: `Token ${token}`
          }
        }
      )

      if (res.data.token) {
        localStorage.setItem("token", res.data.token)
      }

      alert("Password changed successfully")
      setOldPassword("")
      setNewPassword("")
      setConfirmPassword("")
    } catch (error) {
      alert("Password change failed")
      console.log(error)
    }
  }

  return (
    <div
      style={{
        background: "#000000",
        minHeight: "100vh",
        color: "white",
        width: "100%"
      }}
    >
      <Navbar />

      <div
        style={{
          paddingTop: "120px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <div
          style={{
            width: "420px",
            background: "#111",
            padding: "35px",
            borderRadius: "10px",
            boxShadow: "0 0 15px rgba(0,0,0,0.5)"
          }}
        >
          <h1
            style={{
              marginBottom: "25px",
              fontSize: "30px",
              textAlign: "center"
            }}
          >
            Change Password
          </h1>

          <form onSubmit={handleChangePassword}>
            <input
              type="password"
              placeholder="Old Password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "15px",
                borderRadius: "6px",
                border: "none",
                outline: "none",
                background: "#222",
                color: "white",
                fontSize: "15px"
              }}
            />

            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "15px",
                borderRadius: "6px",
                border: "none",
                outline: "none",
                background: "#222",
                color: "white",
                fontSize: "15px"
              }}
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                marginBottom: "20px",
                borderRadius: "6px",
                border: "none",
                outline: "none",
                background: "#222",
                color: "white",
                fontSize: "15px"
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
                borderRadius: "6px",
                fontSize: "16px",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Change Password
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ChangePassword