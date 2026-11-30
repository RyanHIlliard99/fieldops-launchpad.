import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { initAnalytics } from './analytics.js';
import './index.css';

// Apply saved theme before first paint to avoid a flash.
try {
  const saved = JSON.parse(localStorage.getItem('fieldops-launchpad-v1') || '{}');
  if (saved.theme === 'sun') document.documentElement.classList.add('sun');
} catch { /* ignore */ }

initAnalytics();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Offline support + "Add to Home Screen" (normal production build only).
if (import.meta.env.PROD && import.meta.env.MODE !== 'single' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
