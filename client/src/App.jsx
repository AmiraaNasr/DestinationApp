import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import About from './pages/About';
import Contact from './pages/Contact';
import Details from './pages/Details';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        {/* Top navigation bar visible on every page */}
        <Navbar />

        <main className="main-content py-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/destinations/:id" element={<Details />} />
          </Routes>
        </main>

        {/* Simple footer */}
        <footer className="bg-white border-top py-3 text-center text-muted small">
          TravelTime &copy; 2026 - Travel Destinations App
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
