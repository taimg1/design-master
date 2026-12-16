import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { motionAllowed } from './lib/motion';
import './index.css';

if (motionAllowed()) document.documentElement.classList.add('motion');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
