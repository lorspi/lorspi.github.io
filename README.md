# Lab

[lab.lorspi.com](https://lab.lorspi.com/) reúne los experimentos de [Juan Pérez](https://lorspi.com/) en tres categorías: código abierto, públicos y privados. Usa los colores, la tipografía y los componentes de [lorspi.com/marca](https://lorspi.com/marca/).

Cada experimento se publica desde su propio repositorio. Los que usan GitHub Pages aparecen en el mismo dominio, por ejemplo `lab.lorspi.com/kora/`; los demás tienen el suyo. Si el repositorio es privado, la tarjeta no lleva el enlace «Código». Los que no tienen página propia llevan directo a GitHub.

## Agregar un experimento

1. Copia una tarjeta (`<li class="tarjeta …">`) en la sección de `index.html` que le corresponda. Cambia los textos, los enlaces y el símbolo.
2. Agrégalo también a los datos estructurados (`ld+json`). Actualiza el número de proyectos en la descripción de la página, que aparece tres veces.
3. Pon el color de su símbolo en la misma tarjeta: `style="--c:#febe00"`.
4. Si está en `lab.lorspi.com`, suma su dirección a `sitemap.xml`.
5. Si cambiaste `style.css`, `tema.js` o `fichas.js`, sube el número de `?v=` en `index.html` y `404.html`. Los navegadores guardan esos archivos unas horas y, sin ese cambio, mostrarían la versión anterior.
6. Haz commit y push. Se publica en unos minutos.

La cuadrícula tiene cuatro columnas. Una tarjeta con la clase `ancha` ocupa dos.

### Proyectos privados

Su tarjeta no lleva a la aplicación: tiene un botón (`data-ficha="…"`) que abre una ficha con la descripción y las capturas. La ficha es un `<dialog>` al final de `index.html` con ese mismo `id`. No pongas ahí la dirección ni el repositorio, y no los agregues a los datos estructurados. Usa capturas con datos de ejemplo: este repositorio es público.

## Verlo en tu equipo

Es HTML, CSS y JavaScript, sin dependencias ni compilación:

```bash
python -m http.server 8080
```

Luego abre <http://localhost:8080>. Las tarjetas llevan a las páginas publicadas.

## Archivos que no debes borrar

- `CNAME`: mantiene el dominio `lab.lorspi.com`, también para Kora, Nori, Tervo y los demás.
- `.nojekyll`: hace que GitHub publique los archivos tal cual.
- `fintrack/`: redirige a FinTrack.
