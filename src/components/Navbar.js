import React from 'react';

export default function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className={`navbar navbar-expand-lg ${darkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}`}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        
        {/* Brand (Left) */}
        <a className="navbar-brand" href="/textfrom">TextUtils</a>

        {/* Center Nav Items */}
        <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
          <ul className="navbar-nav mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/textfrom">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="/about">About</a>
            </li>
          </ul>
        </div>

        {/* Dark Mode Switch (Right) */}
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            id="darkModeSwitch"
            checked={darkMode}
            onChange={toggleDarkMode}
          />
          <label className={`form-check-label text-${darkMode ? 'light' : 'dark'}`} htmlFor="darkModeSwitch">
            {darkMode ? 'Dark Mode' : 'Light Mode'}
          </label>
        </div>
      </div>
    </nav>
  );
}
