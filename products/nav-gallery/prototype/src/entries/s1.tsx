import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { S1Page } from '../pages/S1Page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <S1Page />
  </StrictMode>,
);
