import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Login from "./components/Login"
import Signup from "./components/Signup"
import Home from "./pages/Home"
import MovieDetails from "./pages/MovieDetails"
import WatchListPage from "./pages/WatchListPage"
import HistoryPage from "./pages/HistoryPage"
import ChangePassword from "./pages/ChangePassword"
import ProfilePage from "./pages/ProfilePage"

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token")
  return token ? children : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />

        <Route
          path="/movie/:id"
          element={
            <PrivateRoute>
              <MovieDetails />
            </PrivateRoute>
          }
        />

        <Route
          path="/watchlist"
          element={
            <PrivateRoute>
              <WatchListPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/history"
          element={
            <PrivateRoute>
              <HistoryPage />
            </PrivateRoute>
          }
        />

        <Route
          path="/change-password"
          element={
            <PrivateRoute>
              <ChangePassword />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
           <PrivateRoute>
            <ProfilePage />
        </PrivateRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  )
}

export default App