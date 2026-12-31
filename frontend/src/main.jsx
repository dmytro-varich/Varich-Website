import { useEffect, useState } from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ToogleSwitch from './components/ToogleSwitch/ToogleSwitch.jsx';
import './index.css'
import App from './App.jsx'

import './styles/colors.css';
import './styles/global.css';
import './styles/motion.css';
import './styles/spacing.css';
import './styles/typography.css';

function Root() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  }, [darkMode]);

  return (
    <>
      <ToogleSwitch checked={darkMode} onChange={setDarkMode} />
      <App />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
