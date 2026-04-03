import Navbar from "../components/Navbar"

function ProfilePage() {
  const username = localStorage.getItem("username")
  const email = localStorage.getItem("email")

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("username")
    localStorage.removeItem("email")

    window.location.href = "/login"
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#000",
        color: "white"
      }}
    >
      <Navbar />

      <div
        style={{
          paddingTop: "120px",
          display: "flex",
          justifyContent: "center"
        }}
      >
        <div
          style={{
            width: "400px",
            backgroundColor: "#111",
            borderRadius: "12px",
            padding: "30px",
            textAlign: "center",
            boxShadow: "0 0 20px rgba(229, 9, 20, 0.3)"
          }}
        >
          <div
            style={{
              width: "90px",
              height: "90px",
              borderRadius: "50%",
              backgroundColor: "#E50914",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
              fontWeight: "bold",
              margin: "0 auto 20px auto"
            }}
          >
            {username ? username.charAt(0).toUpperCase() : "U"}
          </div>

          <h2
            style={{
              marginBottom: "10px"
            }}
          >
            {username}
          </h2>

          <p
            style={{
              color: "#aaa",
              marginBottom: "30px"
            }}
          >
            {email}
          </p>

          <button
            onClick={() => (window.location.href = "/change-password")}
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              backgroundColor: "#222",
              color: "white",
              border: "1px solid #333",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "15px"
            }}
          >
            Change Password
          </button>

          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#E50914",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "15px"
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage