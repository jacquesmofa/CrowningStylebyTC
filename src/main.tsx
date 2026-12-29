import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/italiana/latin-400.css';
import '@fontsource/red-hat-text/latin-400.css';
import '@fontsource/red-hat-text/latin-500.css';
import '@fontsource/red-hat-text/latin-600.css';
import '@fontsource/red-hat-text/latin-700.css';
import '@fontsource/red-hat-text/latin-ext-400.css';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
