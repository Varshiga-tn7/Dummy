import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import LoginPage from './components/LoginPage';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check if user has a stored session on app load
  useEffect(() => {
    const storedSession = localStorage.getItem('userSession');
    if (storedSession === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    // Store session in localStorage
    localStorage.setItem('userSession', 'authenticated');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    // Clear session from localStorage
    localStorage.removeItem('userSession');
  };

  return (
    <div className="App">
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
