import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ClexxusThemeProvider } from 'clexxus-3d-ui';
import 'clexxus-3d-ui/styles.css';
import './index.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClexxusThemeProvider defaultTheme="dark" scope="document">
      <App />
    </ClexxusThemeProvider>
  </StrictMode>,
);
