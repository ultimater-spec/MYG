import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/animations/gsap';
import '@/styles/globals.css';
import { App } from './App';

if (import.meta.env.DEV) {
  window.addEventListener('error', (event) => {
    console.error('[MYG Global Error]', event.error ?? event.message);
  });
  window.addEventListener('unhandledrejection', (event) => {
    console.error('[MYG Unhandled Promise Rejection]', event.reason);
  });
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root mount element #root was not found in index.html');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
