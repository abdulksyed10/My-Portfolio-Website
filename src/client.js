import { inject } from '@vercel/analytics';

if (import.meta.env.PROD) inject();

if (document.getElementById('stage')) {
  import('./client/home.js');
  // Three.js is the largest download, so it loads on its own.
  import('./client/race.js');
}
