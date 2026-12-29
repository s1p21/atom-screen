import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@atom-screen/themes/styles/base.css';
import '@atom-screen/core/style.css';
import '@atom-screen/charts/style.css';
import '@atom-screen/decorations/style.css';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
