import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { H1Page } from '../pages/H1Page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <H1Page />
  </StrictMode>,
);
