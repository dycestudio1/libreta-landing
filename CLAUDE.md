# Landing de Libreta

La página pública de Libreta: **https://www.libreta.dev** (libreta.dev redirige a www).

- Es HTML estático: el CSS y el JavaScript de cada página están adentro del archivo.
- Tiene una sola función de Vercel, el chat de ventas (`api/chat.js`).

El detalle de cada archivo, el tablero, el formulario de demo y los idiomas está en el [README](README.md). Leelo antes de cambiar algo.

## Reglas

1. **Este repo es público.** No subas nada interno: clientes reales, precios en negociación, credenciales, rutas de las computadoras de D&C ni enlaces a repos privados.
2. **Solo se edita el español.**
   - Las fuentes son `index.html` y `tablero.html`.
   - Las versiones en portugués e inglés se generan con `python3 i18n/armar.py`: `pt/`, `en/`, `tablero-pt.html` y `tablero-en.html`.
   - Cada vez que cambia un texto en español, corré `armar.py` y subí también lo que genera.
   - Si cambia el tablero, volvé a sacar las fotos con `python3 i18n/fotos.py`.
3. **La marca está en las palabras.**
   - Español rioplatense con voseo, y números en vez de adjetivos.
   - Colores: Vereda `#0B6E7C` y Aviso `#FF6A3D`. Letras: Figtree e IBM Plex Mono.
4. **El chat de ventas** (`api/chat.js`) llama a Claude.
   - Usa `ANTHROPIC_API_KEY`, que está en el proyecto de Vercel. Sin esa variable responde 503 y la página contesta con sus respuestas escritas.
   - Atiende solo a libreta.dev, a las vistas previas de Vercel y a localhost.
5. **Lo que no es de la página va en `.vercelignore`:** el README, este archivo e `i18n/`. Si no, Vercel lo publica en el sitio.

## Dónde se publica

- Vercel publica en www.libreta.dev cada cambio que entra a `main`, a los pocos segundos.
- Cada rama tiene su vista previa, con su propio link, sin tocar la página publicada.

## Cómo se prueba

- **La página:** `npx serve@14.2.4 -l 3300 .` y abrí http://localhost:3300 (los otros idiomas, en `/pt` y `/en`).
  - Probala también con el ancho de un celular: hasta 800 px el tablero es una foto, no el interactivo.
- **Las traducciones:**
  - `python3 i18n/extraer.py` lista lo que falta traducir.
  - `armar.py` no escribe nada hasta que esté todo traducido.
- **El chat:** con un servidor estático no anda, porque es una función de Vercel. Se prueba en la vista previa de la rama.

## Estrategia común de los productos D&C

Libreta es uno de los cinco productos de D&C: Tildalo, Rondín, Encargue, Libreta y Business Hub.

- La estrategia común está en el cerebro de la empresa, en `agency/productos/estrategia.md`.
- Lo que hoy hace Libreta está en el mismo lugar, en `agency/productos/libreta/README.md`.
- Las conversaciones de D&C los tienen a mano (`agency/CLAUDE-equipo.md`).

Leelos antes de cambiar lo que la página promete del producto, para que diga lo mismo que la app y las otras landings.

## Git

- Nunca cambies la identidad al commitear.
- Cada cambio va en una rama y entra por PR contra `main`. Lo mergea Gian.
