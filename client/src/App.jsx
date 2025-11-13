import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Buses from './pages/Buses';
import Tracking from './pages/Tracking';
import LowSignal from './pages/LowSignal';
import Notifications from './pages/Notifications';
import DriverPortal from './pages/DriverPortal';

function App() {
  return (
    <Router>
      <nav className="bg-secondary p-4 text-white">
        <Link to="/" className="mr-4 hover:underline">Splash</Link>
        <Link to="/login" className="mr-4 hover:underline">Login</Link>
        <Link to="/dashboard" className="mr-4 hover:underline">Dashboard</Link>
        <Link to="/buses" className="mr-4 hover:underline">Buses</Link>
        <Link to="/tracking" className="mr-4 hover:underline">Tracking</Link>
        <Link to="/lowsignal" className="mr-4 hover:underline">LowSignal</Link>
        <Link to="/notifications" className="mr-4 hover:underline">Notifications</Link>
        <Link to="/driver" className="mr-4 hover:underline">DriverPortal</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/lowsignal" element={<LowSignal />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/driver" element={<DriverPortal />} />
      </Routes>
    </Router>
  );
}

export default App;
