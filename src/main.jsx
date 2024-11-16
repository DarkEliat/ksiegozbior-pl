import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';

import { GlobalContextProvider } from './components/GlobalContext';
import App from './App.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalContextProvider>
      <App />
    </GlobalContextProvider>
  </StrictMode>
);
