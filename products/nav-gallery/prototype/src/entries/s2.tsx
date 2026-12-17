import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { S2Page } from '../pages/S2Page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <S2Page />
  </StrictMode>,
);
