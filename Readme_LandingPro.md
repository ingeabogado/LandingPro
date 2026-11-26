# Landing Pro — Plantilla premium vanilla (HTML + CSS + JS)

Plantilla de landing page para negocios de servicios, en **HTML + CSS + JS
puros, cero dependencias**: abre directo en el navegador, sin build. Demostrada
con el negocio ficticio "Vértice Asesores" (consultoría PyME).

**Demo en vivo:** https://www.ingeabogado.com/dev/proyectos/landing-pro

## Qué problema resuelve (valor de mercado)

- Una PyME necesita presencia creíble ya: esta plantilla se adapta en horas
  (textos, colores, precios) y se publica en cualquier hosting estático.
- Cero dependencias = cero mantenimiento: sin `npm install`, sin builds rotos,
  sin vulnerabilidades de terceros; funciona dentro de 10 años igual que hoy.
- Sirve como base vendible: cada cliente nuevo es un fork con su marca.

## Lo que trae

- 9 secciones con copy concreto en español: header sticky con nav móvil, hero
  con prueba social, tira de clientes, servicios, proceso, planes, testimonios,
  FAQ con acordeón, contacto y footer.
- Interactividad vanilla: hamburguesa, reveal on scroll (`IntersectionObserver`),
  acordeón accesible, formulario demo con validación y éxito inline.
- Responsive móvil→escritorio, targets táctiles ≥44px, `prefers-reduced-motion`,
  skip link, focos visibles y landmarks semánticos.
- Auto-ajuste de altura por `postMessage` cuando vive embebida en un iframe.

## Lo que demuestra (empleadores y clientes)

| Señal que buscan | Dónde verla |
|---|---|
| Domina los fundamentos, no solo frameworks | Todo a mano: semántico, responsive, accesible (`index.html`, `styles.css`, `app.js`) |
| Piensa en producción | Detalle real: validación, estados, `aria-expanded`, `hidden`, año dinámico |
| Diseño con sistema, no pegotes | Tokens CSS, una escala tipográfica, un breakpoint coherente |
| Accesibilidad y responsive reales | Skip link, focos, landmarks, 44px táctiles, `prefers-reduced-motion` |
| Código legible y portable | 3 archivos comentados; cualquiera lo edita sin toolchain |

## Cómo usarla

Sin build: abre `index.html` en el navegador, o sirve la carpeta:

```bash
cd LandingPro
python3 -m http.server 8080   # → http://localhost:8080
```

Para adaptarla a un cliente: edita textos en `index.html`, colores en `:root`
de `styles.css` y datos de contacto en ambas.

## Estructura

```text
LandingPro/
├── index.html            # marcado semántico ES + SEO básico
├── styles.css            # tokens, responsive, animaciones
├── app.js                # menú, acordeón, reveal, form demo, autoresize
└── Readme_LandingPro.md
```

## Autor y licencia

Desarrollado por José Andrés Dávila L. 2026. Licencia libre con atribución al autor
(registro Creative Commons en trámite).
