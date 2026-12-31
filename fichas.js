// Fichas de los proyectos privados: abrir, cerrar y pasar las capturas
for (const boton of document.querySelectorAll('[data-ficha]')) {
  boton.onclick = () => document.getElementById(boton.dataset.ficha).showModal();
}
for (const ficha of document.querySelectorAll('.ficha')) {
  const tira = ficha.querySelector('.tira'), total = tira.children.length;
  const cuenta = ficha.querySelector('.mandos span'), pasos = ficha.querySelectorAll('[data-paso]');
  const actual = () => Math.round(tira.scrollLeft / tira.clientWidth) || 0;
  const pinta = () => {
    const i = actual(), texto = `${i + 1} de ${total}`;
    if (cuenta.textContent !== texto) cuenta.textContent = texto;
    // aria-disabled y no disabled, para no perder el foco al llegar al final
    pasos.forEach(b => b.setAttribute('aria-disabled', b.dataset.paso < 0 ? i === 0 : i === total - 1));
  };
  pasos.forEach(b => b.onclick = () => tira.scrollTo({ left: (actual() + Number(b.dataset.paso)) * tira.clientWidth }));
  tira.addEventListener('scroll', pinta, { passive: true });
  pinta();
  ficha.querySelector('[data-cerrar]').onclick = () => ficha.close();
  // Un clic en el fondo, fuera de la ficha, también la cierra
  let fuera = false;
  ficha.onpointerdown = e => { fuera = e.target === ficha; };
  ficha.onclick = e => { if (fuera && e.target === ficha) ficha.close(); };
}
