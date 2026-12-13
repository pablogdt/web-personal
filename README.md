# pablogomezdeltorno.es

Web personal de Pablo Gómez del Torno: HTML estático con una terminal interactiva, servido con GitHub Pages. No hay framework ni dependencias en el navegador.

## Qué hay en el repo

| Ruta | Para qué sirve |
|---|---|
| `index.html` | La web. **Se genera** con `build.py`: no la edites a mano |
| `api/` | La API JSON (ver más abajo). También se genera |
| `404.html` | Página de error con estilo de terminal. GitHub Pages la sirve sola |
| `src/content.js` | **Todo el contenido**, en inglés y español. Aquí se edita |
| `src/index.template.html` | Diseño, estilos y lógica de la terminal |
| `src/gen_api.js` | Genera `api/` a partir de `content.js` |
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
curl -s https://pablogomezdeltorno.es/api/me
```

## La API

API JSON estática, de solo lectura, generada desde `src/content.js` por `build.py`. Base: `https://pablogomezdeltorno.es/api` (mientras no haya dominio, `https://pablogdt.github.io/web-personal/api`).

| Método | Recurso | Devuelve |
|---|---|---|
| GET | `/me` | Perfil (singleton) con `_links` a los demás recursos |
| GET | `/experiences` | Puestos, del más reciente al más antiguo |
| GET | `/projects` | Proyectos propios |
| GET | `/skills` | Herramientas agrupadas |
| GET | `/education` | Titulaciones |
| GET | `/languages` | Idiomas |
| GET | `/contact` | Email y perfiles |

Convenciones: recursos con sustantivos y colecciones en plural; cada elemento lleva `id`; claves en `snake_case`; fechas ISO 8601 (`2026-10`, `end_date: null` = puesto actual); las colecciones van envueltas en `{ data, count, _links }`.

```bash
curl -s https://pablogomezdeltorno.es/api/me
curl -s https://pablogomezdeltorno.es/api/experiences
```

Limitaciones de GitHub Pages (hosting estático):
- **Content-Type:** Pages lo decide por la extensión del archivo y no se puede configurar. Por eso cada recurso existe dos veces: `/api/me` (ruta REST, se sirve como `application/octet-stream`; con `curl` da igual, pero el navegador lo descarga) y `/api/me.json` (mismo cuerpo, servido como `application/json`; es el que enlaza la web).
- **Rutas por elemento** (`/experiences/{id}`, `/projects/{id}`…): funcionan en la terminal de la web (`curl /experiences/diverger`, con `404` y la lista de ids válidos si no existe; cada experiencia y proyecto tiene además un botón `GET` en la página). En el hosting no se publican, porque un archivo `experiences` y una carpeta `experiences/` no pueden convivir; ahí los elementos se identifican por `id` dentro de la colección.
- **Errores y métodos:** una ruta inexistente devuelve la página `404.html`, no un JSON de error. Solo hay `GET`: para escribirte, la terminal tiene el comando `mail`, que abre la app de correo del visitante (`mailto`).

## La terminal

Comandos: `help`, `api` (lista de endpoints), `curl /<recurso>` (llama a la API; acepta `/me`, `me` o la URL completa; otros métodos devuelven `405`), `mail [mensaje]` (abre la app de correo del visitante), `whoami`, `experience`, `skills`, `projects`, `contact`, `open github|linkedin`, `lang en|es`, `theme`, `clear`. Con **Ctrl K** (o ⌘K) se abre la paleta de comandos.

El tema sigue el del sistema hasta que el visitante lo cambia; el idioma, el del navegador. Las dos elecciones se guardan en `localStorage`.
