import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ToggleButton from './components/ToggleButton';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const appStyles = {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: darkMode ? '#333' : '#f2f2f2',
    color: darkMode ? '#fff' : '#000',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={appStyles}>
      <Header darkMode={darkMode} />
      <ToggleButton darkMode={darkMode} toggleTheme={toggleTheme} />
    </div>
  );
}

export default App;