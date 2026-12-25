import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

function normalizeLegacyUrl() {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams(window.location.search);
  if (params.has('policy') || params.has('vacancy') || params.has('page')) {
    window.history.replaceState(null, '', '/');
    return;
  }

  const hash = window.location.hash;
  if (hash.startsWith('#vacancy=') || hash.startsWith('#page=') || hash.startsWith('#policy=')) {
    window.history.replaceState(null, '', '/');
    return;
  }

  const category = params.get('category')?.trim().toLowerCase();
  if (category === 'latest-update' || category === 'news') {
    window.history.replaceState(null, '', '/news/');
    return;
  }
  if (category === 'yojana' || category === 'scholarship') {
    window.history.replaceState(null, '', `/${category}/`);
    return;
  }
  if (params.has('category')) {
    window.history.replaceState(null, '', '/');
    return;
  }

  const pathname = window.location.pathname;
  if (pathname !== '/' && !pathname.includes('.')) {
    const cleanPath = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    const targetPath = `/${cleanPath}/`;
    if (pathname !== targetPath) {
      window.history.replaceState(null, '', `${targetPath}${window.location.search}${window.location.hash}`);
    }
  }
}

normalizeLegacyUrl();

createRoot(document.getElementById('root')!).render(<App />);
