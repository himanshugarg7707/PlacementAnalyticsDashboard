// Contributors: Alankrit Narang, Himanshu Garg & Diya Arora - Application Entry Point with Routing
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import './topQuestions.css';
import { ThemeProvider } from './context/ThemeContext';
import { PortalProvider } from './context/PortalContext';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <PortalProvider>
          <App />
        </PortalProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
