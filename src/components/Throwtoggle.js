import React, { useState } from 'react';

function Throwtoggle() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const themeStyle = {
    backgroundColor: isDarkMode ? '#333' : '#fff',
    color: isDarkMode ? '#fff' : '#333',
    minHeight: '100vh',
    padding: '20px'
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: isDarkMode ? 'black' : 'white',
    color: isDarkMode ? 'white' : 'black',
    borderRadius: '5px',
    cursor: 'pointer'
  };

  return (
    <div style={themeStyle}>
      <h1>{isDarkMode ? 'Dark Mode' : 'Light Mode'}</h1>
      <button style={buttonStyle} onClick={() => setIsDarkMode(!isDarkMode)}>
        Switch Theme
      </button>
    </div>
  );
}

export default Throwtoggle;
