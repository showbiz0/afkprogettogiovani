# AFK Progetto Giovani
### www.afkprogettogiovani.it

Sito dell'associazione, fatto con [Astro](https://astro.build) e generato come sito statico.

## Sviluppo

Serve Node.js 22.23.4 o più recente (Astro 7).

```bash
npm install
npm run dev      # sito in locale su http://localhost:4321
npm run build    # genera il sito in dist/
```

## Pubblicazione

Ogni push su `main` avvia la GitHub Action in `.github/workflows/deploy.yml`, che fa la build e carica `dist/` via SFTP nella cartella `httpdocs` del server.
Il caricamento cancella dal server i file che non sono in `dist/`, tranne `.well-known/`, `cgi-bin/` e `stats/` (Matomo).

## Contenuti modificabili da Pages CMS

La configurazione è in `.pages.yml`. Ogni modifica fatta dal CMS è un commit su `main`, quindi va online da sola.

| Nel CMS | File | Dove appare |
| --- | --- | --- |
| Prossimo evento | `src/content/upcoming/next.yml` | Home e /eventi |
| Eventi | `src/content/events/*.md` | /eventi e pagine dei singoli eventi |
| Dicono di noi | `src/content/testimonials/list.yml` | /dicono-di-noi |
| QR code | `public/qrcode/destination.json` | Dove porta www.afkprogettogiovani.it/qrcode |
| Link in bio | `src/content/links/links.yml` | www.afkprogettogiovani.it/link/ (link nella bio di Instagram) |

La pagina /link/ mostra in alto il "Prossimo evento" quando è attivo, poi i "Link in evidenza" e infine i "Link fissi".

## Statistiche (Matomo)

Matomo è installato sul server in `httpdocs/stats/` (fuori dal repository) e si apre su www.afkprogettogiovani.it/stats/.
Il codice di tracciamento è in `src/components/Analytics.astro`: niente cookie, attivo solo nella build di produzione.
Le scansioni del QR code sono registrate lato server da `public/qrcode/index.php`.
Se cambiano le impostazioni privacy di Matomo (anonimizzazione IP, durata dei dati), aggiorna anche `src/pages/privacy.astro`.

## Video della home

`public/hero.webm` (VP9) e `public/hero.mp4` (H.264, con `faststart`) sono lo stesso video; `public/hero-poster.webp` è il primo fotogramma.
Se cambi il video, rigenera tutti e tre:

```bash
ffmpeg -i nuovo.mp4 -an -c:v libx264 -crf 26 -movflags +faststart public/hero.mp4
ffmpeg -i public/hero.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 public/hero.webm
ffmpeg -i public/hero.mp4 -frames:v 1 -q:v 2 poster.jpg   # poi convertilo in public/hero-poster.webp
```

## Icone

Le icone sono SVG di Font Awesome inseriti direttamente nella pagina (`src/icons.ts`), non il font intero.
Per usare un'icona nuova, importala in `src/icons.ts` e aggiungila alla lista; poi si usa come prima, es. `icon="fa-solid fa-star"`.

## SEO e condivisione

Titolo, descrizione, immagine di condivisione e dati strutturati sono nel `<head>` di `src/layouts/Layout.astro`; ogni pagina passa i suoi (`title`, `description`, `image`).
L'immagine di condivisione predefinita è `public/og-image.jpg`; le pagine degli eventi usano la prima foto della galleria.
La sitemap (`/sitemap-index.xml`) è generata da `@astrojs/sitemap` a ogni build.
