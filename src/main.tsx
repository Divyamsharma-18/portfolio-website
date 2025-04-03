import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

console.log("Designed and built with love by Divyam Sharma. You can say Hi to me on - https://x.com/Heydivyamsharma")