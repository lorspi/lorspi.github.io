// Tema claro u oscuro: el del sistema hasta que la persona elija uno con el punto
const raiz = document.documentElement, boton = document.getElementById('tema');
const sistema = matchMedia('(prefers-color-scheme: dark)');
function pinta(oscuro) {
  raiz.classList.toggle('dark', oscuro);
  boton.setAttribute('aria-label', oscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro');
  document.querySelector('meta[name=theme-color]').content = oscuro ? '#111317' : '#fbfaf9';
}
const guardado = () => { try { return localStorage.theme; } catch { return undefined; } };
pinta(raiz.classList.contains('dark'));
boton.hidden = false;
boton.onclick = () => {
  const oscuro = !raiz.classList.contains('dark');
  try { localStorage.theme = oscuro ? 'dark' : 'light'; } catch {}
  pinta(oscuro);
};
sistema.addEventListener('change', e => { if (!guardado()) pinta(e.matches); });
