import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { S3Page } from '../pages/S3Page';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <S3Page />
  </StrictMode>,
);
