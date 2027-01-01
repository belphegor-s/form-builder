import { createRoot } from 'react-dom/client';
import '@fontsource-variable/schibsted-grotesk';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';

// After a new deploy an open tab asks for files that are gone; a reload gets the current ones.
window.addEventListener('vite:preloadError', () => window.location.reload());

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
