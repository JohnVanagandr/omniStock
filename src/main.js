import "@styles/index.css";
import "@styles/animations.css";


import app from './core/app.js';


// authModal;

app.bootstrap().catch((err) => {
  console.error('Error al iniciar la app:', err);
  const el = document.getElementById('app');
  if (el) el.innerHTML = `<div style="padding:24px;color:#b91c1c">Error al iniciar la aplicación: ${err.message}</div>`;
});
