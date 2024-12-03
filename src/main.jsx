import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';

import { Provider as ChakraProvider } from './components/ui/provider';

import { GlobalContextProvider } from './components/GlobalContext';
import App from './App.jsx';

import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ChakraProvider>
      <GlobalContextProvider>
        <App />
      </GlobalContextProvider>
    </ChakraProvider>
  </StrictMode>
);
