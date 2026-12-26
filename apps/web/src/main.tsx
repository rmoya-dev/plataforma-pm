import '@fontsource-variable/plus-jakarta-sans/wght.css';
import '@fontsource-variable/sora/wght.css';
import 'katex/dist/katex.min.css';
import './styles.css';
import './en-vivo.css';
import './clase.css';
import './certificacion.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';

const raiz = document.getElementById('root');
if (!raiz) throw new Error('No se encontró el elemento #root');

createRoot(raiz).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
