import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import IncidentList from './pages/IncidentList';
import IncidentDetail from './pages/IncidentDetail';
import CreateIncident from './pages/CreateIncident';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <div className="container">
            <h1>Incident Tracker</h1>
            <nav>
              <Link to="/" className="nav-link">Incidents</Link>
              <Link to="/create" className="nav-link btn-primary">New Incident</Link>
            </nav>
          </div>
        </header>
        
        <main className="app-main">
          <div className="container">
            <Routes>
              <Route path="/" element={<IncidentList />} />
              <Route path="/incidents/:id" element={<IncidentDetail />} />
              <Route path="/create" element={<CreateIncident />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
