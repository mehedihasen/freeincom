import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 p-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />


          <Route path="/offerwalls" element={<h1>Offerwalls</h1>} />
          <Route path="/leaderboard" element={<h1>Leaderboard</h1>} />
          <Route path="/rewards" element={<h1>Rewards</h1>} />
          <Route path="/blog" element={<h1>Blog</h1>} />
          <Route path="/dashboard" element={<Dashboard />} />

            </Routes>
        
      </div>
    </BrowserRouter>
  );
}

export default App;