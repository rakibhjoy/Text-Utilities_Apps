import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import TextFrom from './components/TextFrom';
import Alert from './components/Alert';
import About from './components/About';
// import Curocel from './components/Curocel';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type = "success") => {
    setAlert({ msg: message, type });
    setTimeout(() => setAlert(null), 2000);
  };

  const toggleMode = () => {
    if (!darkMode) {
      setDarkMode(true);
      showAlert("Dark mode has been enabled");
      document.title = "Textutils - Dark Mode";
    } else {
      setDarkMode(false);
      showAlert("Light mode has been enabled");
      document.title = "Textutils - Light Mode";
    }
  };

  useEffect(() => {
    if (darkMode) {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "white";
    } else {
      document.body.style.backgroundColor = "white";
      document.body.style.color = "black";
    }
  }, [darkMode]);

  return (
    <Router>
      <div className={darkMode ? 'dark-mode' : ''}>
        <Navbar toggleDarkMode={toggleMode} darkMode={darkMode} />
        <Alert alert={alert} />
        <div className="container my-3">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <h1 className="text-center">Welcome to the App</h1>
                  <TextFrom showAlert={showAlert} darkMode={darkMode} />
                </>
              }
            />
            <Route path="/textfrom" element={<TextFrom showAlert={showAlert} darkMode={darkMode} />} />
            <Route path="/about" element={<About darkMode={darkMode} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
