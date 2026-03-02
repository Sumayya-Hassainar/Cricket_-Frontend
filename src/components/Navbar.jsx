import { Link, useNavigate } from "react-router-dom"

function Navbar() {
  const role = localStorage.getItem("role")
  const navigate = useNavigate()

  const logout = () => {
    localStorage.clear()
    navigate("/")
  }

  return (
    <nav className="bg-blue-800 text-white shadow">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="space-x-4">
          <Link to="/" className="hover:text-yellow-300">Home</Link>
          {role && <Link to="/dashboard" className="hover:text-yellow-300">Dashboard</Link>}
          {role === "admin" && (
            <>
              <Link to="/create-team" className="hover:text-yellow-300">Create Team</Link>
              <Link to="/create-match" className="hover:text-yellow-300">Create Match</Link>
            </>
          )}
          {(role === "admin" || role === "scorer") && (
            <Link to="/live" className="hover:text-yellow-300">Live Match</Link>
          )}
        </div>

        <div>
          {role ? (
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="bg-green-500 px-4 py-1 rounded hover:bg-green-600"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar