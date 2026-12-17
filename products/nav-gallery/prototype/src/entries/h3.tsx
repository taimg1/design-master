import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { H3Page } from '../pages/H3Page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <H3Page />
  </StrictMode>,
);
