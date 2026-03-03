import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import CreateTeam from "./pages/CreateTeam"
import CreateMatch from "./pages/CreateMatch"
import LiveMatch from "./pages/LiveMatch"
import "./App.css"
import Register from "./pages/Register"

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register/>}/>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create-team" element={<CreateTeam />} />
          <Route path="/create-match" element={<CreateMatch />} />
          <Route path="/live" element={<LiveMatch />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App