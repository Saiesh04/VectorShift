import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { ThemeProvider } from './theme';

const AppWithTheme = () => (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AppWithTheme />
  </React.StrictMode>
);
