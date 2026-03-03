import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Navbar() {
  const [role, setRole] = useState(localStorage.getItem("role"))
  const navigate = useNavigate()

  useEffect(() => {
    const handleStorageChange = () => {
      setRole(localStorage.getItem("role"))
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const logout = () => {
    localStorage.clear()
    setRole(null)
    navigate("/")
  }

  return (
    <nav>
      <div className="container">
        <Link to="/">Home</Link>

        {role && <Link to="/dashboard">Dashboard</Link>}

        {role === "admin" && (
          <>
            <Link to="/create-team">Create Team</Link>
            <Link to="/create-match">Create Match</Link>
          </>
        )}

        {(role === "admin" || role === "scorer") && (
          <Link to="/live">Live Match</Link>
        )}

        {role ? (
          <button onClick={logout} style={{ float: "right" }}>
            Logout
          </button>
        ) : (
          <Link to="/login" style={{ float: "right" }}>
            Login
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar