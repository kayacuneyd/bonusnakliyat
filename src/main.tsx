import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource-variable/manrope/index.css';
import '@fontsource-variable/jetbrains-mono/index.css';
import './styles/global.css';

import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
