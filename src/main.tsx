import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const container = document.getElementById('root');

if (container) {
  // We use a property on the container itself to track if a root has already been created.
  // This is the most reliable way to prevent the "already passed to createRoot" error.
  let root = (container as any)._reactRoot;

  if (!root) {
    root = createRoot(container);
    (container as any)._reactRoot = root;
  }

  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
