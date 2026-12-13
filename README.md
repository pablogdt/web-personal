# pablogomezdeltorno.es

Web personal de Pablo Gómez del Torno: HTML estático con una terminal interactiva, servido con GitHub Pages. No hay framework ni dependencias en el navegador.

## Qué hay en el repo

| Ruta | Para qué sirve |
|---|---|
| `index.html` | La web. **Se genera** con `build.py`: no la edites a mano |
| `api/*.json` | La "API" de la terminal: `me`, `experience`, `projects`, `skills`, `education`, `contact`. También se genera |
| `404.html` | Página de error con estilo de terminal. GitHub Pages la sirve sola |
| `src/content.js` | **Todo el contenido**, en inglés y español. Aquí se edita |
| `src/index.template.html` | Diseño, estilos y lógica de la terminal |
| `src/gen_api.js` | Genera `api/*.json` a partir de `content.js` |
| `build.py` | Regenera `index.html` y `api/` |
| `.nojekyll` | Sirve los archivos tal cual, sin pasar por Jekyll |

## Editar y publicar cambios

```bash
# 1. Edita src/content.js (o el diseño en src/index.template.html)
python3 build.py          # necesita Node para generar la API
git add -A && git commit -m "Actualiza contenido" && git push
```

GitHub Pages publica el cambio en uno o dos minutos.

## Dónde está publicada

Este repo (`pablogdt/web-personal`) es un *project site* de GitHub Pages, independiente del resto de webs de la cuenta:

- Ahora: https://pablogdt.github.io/web-personal/
- Cuando conectes el dominio: https://pablogomezdeltorno.es/

## Conectar el dominio .es (una sola vez)

### 1. Registrar el dominio (≈ 7,25 € el primer año)
Registra `pablogomezdeltorno.es` en OVHcloud (5,99 € + IVA el primer año, 6,99 € + IVA/año después) o en DonDominio (6,95 € + IVA siempre). Solo el dominio, sin hosting. Si eliges otro nombre, cámbialo en `src/content.js` (`domain`) y en las URLs `canonical` / `og:url` de `src/index.template.html`, y vuelve a ejecutar `build.py`.

### 2. Configurar el dominio en este repo
Ve a **Settings → Pages → Custom domain**, escribe `pablogomezdeltorno.es` y guarda. Hazlo **después** de crear los registros DNS del paso 4: si no, la web redirige a un dominio que aún no resuelve. Esto solo afecta a este repo; tus otros sites siguen en `pablogdt.github.io/<repo>`.

### 3. Verificar el dominio en GitHub (recomendado)
Así nadie más puede apuntar tu dominio a su GitHub Pages. Ve a **tu perfil → Settings → Pages → Add a domain** y añade en el DNS el registro TXT que te indique (`_github-pages-challenge-pablogdt`).

### 4. DNS en el registrador
Borra los registros A, AAAA y CNAME que vengan por defecto en `@` y `www`, y crea estos:

| Tipo | Nombre | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | pablogdt.github.io. |

### 5. HTTPS
Cuando el DNS haya propagado, marca **Enforce HTTPS** en Settings → Pages. Puede tardar hasta 24 h en estar disponible.

Para comprobar que todo funciona:
```bash
curl -s https://pablogomezdeltorno.es/api/me.json
```

## La terminal

Comandos: `help`, `whoami`, `experience`, `skills`, `projects`, `contact`, `open github|linkedin`, `lang en|es`, `theme`, `clear`. Con **Ctrl K** (o ⌘K) se abre la paleta de comandos.

El tema sigue el del sistema hasta que el visitante lo cambia; el idioma, el del navegador. Las dos elecciones se guardan en `localStorage`.
