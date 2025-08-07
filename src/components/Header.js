import React from 'react';

function Header({ darkMode }) {
  return (
    <h1>
      {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </h1>
  );
}

export default Header;