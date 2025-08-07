import React from 'react';

function ToggleButton({ darkMode, toggleTheme }) {
  return (
    <button onClick={toggleTheme}>
      Switch to {darkMode ? 'Light' : 'Dark'} Mode
    </button>
  );
}

export default ToggleButton;