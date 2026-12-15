import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { StatesPage } from './StatesPage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StatesPage />
  </StrictMode>,
);
