import React from 'react';
import ReactDOM from 'react-dom/client';
import { AppProvider } from '@demo/fe-shared';
import { ThemeProvider } from '@demo/fe-shared-ui';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </AppProvider>
  </React.StrictMode>
);
