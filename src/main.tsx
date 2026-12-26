import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/space-grotesk';
import 'lenis/dist/lenis.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Production HTML is pre-rendered (scripts/prerender.mjs); the dev server starts empty.
if (root.firstElementChild) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
