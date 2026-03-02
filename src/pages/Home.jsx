import { Link } from "react-router-dom"

function Home() {
  return (
    <div className="text-center">

      <section className="py-16">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Welcome to CricTrackerPro
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          A powerful platform to manage cricket teams, track live matches,
          and analyze player performance in real time.
        </p>

        <Link to="/login">
          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition">
            Get Started
          </button>
        </Link>
      </section>

      <section className="grid md:grid-cols-3 gap-8 mt-10">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-blue-800">
            Live Scoring
          </h3>
          <p className="text-gray-600">
            Update match ball-by-ball with automatic run rate calculation.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-blue-800">
            Team Management
          </h3>
          <p className="text-gray-600">
            Create teams and manage player statistics easily.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-semibold mb-2 text-blue-800">
            Match Reports
          </h3>
          <p className="text-gray-600">
            View past matches and generate performance summaries.
          </p>
        </div>
      </section>

    </div>
  )
}

export default Home