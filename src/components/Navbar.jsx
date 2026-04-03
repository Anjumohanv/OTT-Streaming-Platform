import { useNavigate } from "react-router-dom"
import { FaUserCircle } from "react-icons/fa"

function Navbar() {
  const navigate = useNavigate()

  return (
    <div
      style={{
        width: "100%",
        background: "rgba(0,0,0,0.95)",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        borderBottom: "1px solid #111"
      }}
    >
      <div
        style={{
          width: "100%",
          height: "70px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 60px",
          boxSizing: "border-box"
        }}
      >
        <h2
          onClick={() => navigate("/home")}
          style={{
            color: "#E50914",
            fontSize: "28px",
            fontWeight: "bold",
            margin: 0,
            cursor: "pointer"
          }}
        >
          OTT PLATFORM
        </h2>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "25px",
            color: "white",
            fontSize: "15px"
          }}
        >
          <span
            onClick={() => navigate("/home")}
            style={{ cursor: "pointer" }}
          >
            Home
          </span>

          <span
            onClick={() => navigate("/watchlist")}
            style={{ cursor: "pointer" }}
          >
            Watchlist
          </span>

          <span
            onClick={() => navigate("/history")}
            style={{ cursor: "pointer" }}
          >
            History
          </span>

          <span
            onClick={() => navigate("/profile")}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              fontSize: "28px"
            }}
          >
            <FaUserCircle />
          </span>
        </div>
      </div>
    </div>
  )
}

export default Navbar