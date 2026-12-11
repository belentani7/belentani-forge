import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import HyperglCanvas from './HyperglCanvas.jsx';

const rootEl = document.getElementById('root');
if (!rootEl) throw new Error('Falta #root en react.html');

createRoot(rootEl).render(
  <StrictMode>
    <HyperglCanvas />
  </StrictMode>
);
