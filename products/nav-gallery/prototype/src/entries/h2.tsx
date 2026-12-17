import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { H2Page } from '../pages/H2Page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <H2Page />
  </StrictMode>,
);
