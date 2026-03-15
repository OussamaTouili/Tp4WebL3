import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        {/* Navbar */}
        <nav className="navbar">
          <div className="navbar-container">
            <h1 className="navbar-title">League Of Stones</h1>
            <ul className="navbar-links">
              <li>
                <Link to="/signin" className="navbar-link">Se connecter</Link>
              </li>
              <li>
                <Link to="/signup" className="navbar-link">S'inscrire</Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signin" element={<Connexion />} />
          <Route path="/signup" element={<Inscription />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

// Composant pour la page d'accueil
function HomePage() {
  return <div className="home-page" />;
}
