import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

// Import pages directly (more reliable than lazy loading for debugging)
import Home from './pages/Home';
import Register from './pages/Register';

import Dashboard from './pages/Dashboard';
import How from './pages/How'
import Footer from './components/Footer';
import Login from "./pages/Loginn";


// Loading component
function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-green-900">
      <div className="text-white text-xl">Loading...</div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/how" element={<How />} />
        </Routes>
      </Suspense>
       <Footer/>
    </Router>
  );
}

export default App;