import { useEffect, useState } from "react"

function Home() {

  /* ================= HERO BACKGROUND ================= */
  const heroImage =
    "https://images.unsplash.com/photo-1593766788306-28561086694e"

  /* ================= COUNTRY FLAGS ================= */
  const flags = {
    India: "https://flagcdn.com/w40/in.png",
    Australia: "https://flagcdn.com/w40/au.png",
    England: "https://flagcdn.com/w40/gb.png",
    Pakistan: "https://flagcdn.com/w40/pk.png",
    "South Africa": "https://flagcdn.com/w40/za.png",
    "New Zealand": "https://flagcdn.com/w40/nz.png"
  }

  /* ================= LIVE MATCH ================= */
  const liveMatch = {
    team1: "India",
    team2: "South Africa",
    score1: "145/3",
    overs: "15.2",
    status: "Live"
  }

  /* ================= UPCOMING MATCHES ================= */
  const upcomingMatches = [
    {
      id: 1,
      team1: "Australia",
      team2: "England",
      format: "T20",
      startTime: new Date(Date.now() + 1000 * 60 * 60 * 3)
    },
    {
      id: 2,
      team1: "Pakistan",
      team2: "New Zealand",
      format: "ODI",
      startTime: new Date(Date.now() + 1000 * 60 * 60 * 6)
    }
  ]

  const [countdown, setCountdown] = useState({})

  useEffect(() => {
    const timer = setInterval(() => {
      const updated = {}

      upcomingMatches.forEach(match => {
        const diff = match.startTime - new Date()

        if (diff > 0) {
          const h = Math.floor(diff / (1000 * 60 * 60))
          const m = Math.floor((diff / (1000 * 60)) % 60)
          const s = Math.floor((diff / 1000) % 60)

          updated[match.id] = `${h}h ${m}m ${s}s`
        } else {
          updated[match.id] = "Starting Soon"
        }
      })

      setCountdown(updated)
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  /* ================= NEWS ================= */
  const news = [
    {
      id: 1,
      title: "India dominates powerplay session",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e",
      time: "2 hours ago"
    },
    {
      id: 2,
      title: "Australia announces new squad",
      image:
        "https://images.unsplash.com/photo-1521412644187-c49fa049e84d",
      time: "5 hours ago"
    },
    {
      id: 3,
      title: "T20 World Cup schedule updated",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNaDYeH8gip47ko381RfJzTv5UQIOu4R_Tqw&s",
      time: "1 day ago"
    }
  ]

  /* ================= PAST MATCHES ================= */
  const pastMatches = [
    {
      id: 1,
      team1: "India",
      team2: "Australia",
      result: "India won by 13 runs"
    },
    {
      id: 2,
      team1: "England",
      team2: "Pakistan",
      result: "Pakistan won by 5 wickets"
    }
  ]

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* ================= HERO SECTION ================= */}
      <div
        className="relative w-full h-[60vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 flex flex-col justify-center items-center text-white h-full text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            CricTrackerPro
          </h1>
          <p className="mt-4 text-lg">
            Live Scores • Upcoming Matches • Latest Cricket News
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">

        {/* ================= LIVE SECTION ================= */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Live Match
          </h2>

          <div className="bg-white rounded-xl p-6 shadow">
            <div className="flex justify-between items-center">

              <div className="flex items-center gap-2">
                <img src={flags[liveMatch.team1]} alt="" className="w-6 h-4 rounded-sm" />
                <span className="font-medium">{liveMatch.team1}</span>
              </div>

              <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full animate-pulse">
                {liveMatch.status}
              </span>

              <div className="flex items-center gap-2">
                <img src={flags[liveMatch.team2]} alt="" className="w-6 h-4 rounded-sm" />
                <span className="font-medium">{liveMatch.team2}</span>
              </div>

            </div>

            <div className="text-center mt-4 text-lg font-semibold">
              {liveMatch.score1} ({liveMatch.overs} overs)
            </div>
          </div>
        </section>


        {/* ================= UPCOMING ================= */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Upcoming Matches
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {upcomingMatches.map(match => (
              <div
                key={match.id}
                className="bg-white rounded-xl p-6 shadow hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-2">
                    <img src={flags[match.team1]} alt="" className="w-6 h-4 rounded-sm" />
                    <span>{match.team1}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <img src={flags[match.team2]} alt="" className="w-6 h-4 rounded-sm" />
                    <span>{match.team2}</span>
                  </div>

                </div>

                <div className="text-center text-red-500 text-sm mt-3">
                  {countdown[match.id]}
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* ================= NEWS ================= */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Latest News
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {news.map(item => (
              <div
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow hover:shadow-md transition"
              >
                <img
                  src={item.image}
                  alt="News"
                  className="w-full h-40 object-cover"
                />

                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    {item.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* ================= PAST MATCHES ================= */}
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-4">
            Past Matches
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {pastMatches.map(match => (
              <div
                key={match.id}
                className="bg-white rounded-xl p-6 shadow"
              >
                <div className="flex justify-between items-center">

                  <div className="flex items-center gap-2">
                    <img src={flags[match.team1]} alt="" className="w-6 h-4 rounded-sm" />
                    <span>{match.team1}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <img src={flags[match.team2]} alt="" className="w-6 h-4 rounded-sm" />
                    <span>{match.team2}</span>
                  </div>

                </div>

                <div className="text-center text-gray-600 mt-3 text-sm">
                  {match.result}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

    </div>
  )
}

export default Home