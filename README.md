# Lab

[lab.lorspi.com](https://lab.lorspi.com/) reúne los experimentos de [Juan Pérez](https://lorspi.com/) en una cuadrícula. Usa los colores, la tipografía y los componentes de [lorspi.com/marca](https://lorspi.com/marca/).

Cada experimento se publica desde su propio repositorio. Los que usan GitHub Pages aparecen en el mismo dominio, por ejemplo `lab.lorspi.com/kora/`; Kintsugi y La brújula de Tití tienen el suyo. Si el repositorio es privado, la tarjeta no lleva el enlace «Código».

## Agregar un experimento

1. Copia una tarjeta (`<li class="tarjeta …">`) en `index.html`. Cambia los textos, los enlaces y el símbolo.
2. Agrégalo también a los datos estructurados (`ld+json`) y a la descripción de la página, que nombra los proyectos.
3. Pon el color de su símbolo en la misma tarjeta: `style="--c:#febe00"`.
4. Si está en `lab.lorspi.com`, suma su dirección a `sitemap.xml`.
5. Si cambiaste `style.css` o `tema.js`, sube el número de `?v=` en `index.html` y `404.html`. Los navegadores guardan esos archivos unas horas y, sin ese cambio, mostrarían la versión anterior.
6. Haz commit y push. Se publica en unos minutos.

La cuadrícula tiene cuatro columnas. Una tarjeta con la clase `ancha` ocupa dos.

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
