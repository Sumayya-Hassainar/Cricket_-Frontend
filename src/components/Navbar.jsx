import { useState } from "react"
import { NavLink, useNavigate } from "react-router-dom"

function Navbar({ user }) {
  const [search, setSearch] = useState("")
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "News", path: "/news" },
    { name: "Matches", path: "/matches" },
    { name: "Flicks", path: "/flicks" },
    { name: "Settings", path: "/settings" }
  ]

  return (
    <nav className="bg-black text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="text-xl font-bold">
            CricTrackerPro
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {menuItems.map(item => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `hover:text-red-500 ${
                    isActive ? "text-red-500" : ""
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          {/* Search */}
          <div className="hidden md:block">
            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-1 rounded text-black text-sm"
            />
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">

            {!user && (
              <>
                <button
                  onClick={() => navigate("/register")}
                  className="bg-green-600 px-3 py-1 rounded text-sm hover:bg-green-700"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/login")}
                  className="bg-yellow-500 px-3 py-1 rounded text-sm hover:bg-yellow-600"
                >
                  Admin Login
                </button>
              </>
            )}

            {/* Mobile Toggle */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              ☰
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-gray-900 px-4 py-4 space-y-3">
          {menuItems.map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              className="block hover:text-red-500"
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}

          {!user && (
            <>
              <button
                onClick={() => navigate("/register")}
                className="block w-full bg-green-600 px-3 py-2 rounded"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/login")}
                className="block w-full bg-yellow-500 px-3 py-2 rounded"
              >
                Admin Login
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  )
}

export default Navbar