# Persönliche Homepage – Thorsten

Statische Website mit Blog auf Basis von [Astro](https://astro.build) (v7). Kein Client-JavaScript, keine externen Fonts, keine Cookies.

## Schnellstart

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # erzeugt ./dist (statisch, auf jedem Webspace/CDN hostbar)
npm run preview
```

## Inhalte pflegen

| Was | Wo |
| --- | --- |
| Name, Rolle, E-Mail, Social-Profile, Themen | `src/consts.ts` |
| Domain (Canonical, Sitemap, RSS) | `astro.config.mjs` → `site` |
| Startseite | `src/pages/index.astro` |
| Über mich / Werdegang / Skills | `src/pages/ueber-mich.astro` |
| Blogartikel | `src/content/blog/*.md` (Frontmatter: title, description, pubDate, tags, draft) |
| Impressum / Datenschutz | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |
| Social-Vorschaubild | `public/og-image.jpg` (1200×630) |
| Porträtfoto | `src/assets/thorsten-kraus.jpg` (wird beim Build als WebP/JPEG in mehreren Größen erzeugt) |

Alle Platzhalter sind mit `[PLATZHALTER]` bzw. `[...]` markiert: `grep -rn "\[" src/`.

## Qualität

- **Barrierefreiheit (WCAG 2.2 AA):** Skip-Link, Landmarks, sichtbarer Fokus, Kontraste ≥ 4.5:1 in Hell & Dunkel, `prefers-reduced-motion`, `forced-colors`, Zielgrößen. Geprüft mit axe-core (0 Verstöße).
- **W3C-Standards:** valides HTML (W3C Nu Validator + html-validate: 0 Fehler).
- **Performance:** ~5 KB pro Seite, CSS inline, kein JS. Lighthouse 100/100/100/100.
- **SEO:** Title/Description, Canonical, Open Graph, Sitemap, RSS, robots.txt, semantische Überschriften.
- **GEO:** JSON-LD (`Person`, `WebSite`, `ProfilePage`, `Blog`, `BlogPosting`, `BreadcrumbList`) mit verknüpften `@id`s, `/llms.txt` (automatisch aus Inhalten generiert), KI-Crawler erlaubt.

## Prüfen

```bash
npm run build && npm run check:html
npm run check:w3c
```

## Veröffentlichen auf GitHub Pages

Die Seite liegt im öffentlichen Repository [`ThorstenKraus83/ThorstenKraus83.github.io`](https://github.com/ThorstenKraus83/ThorstenKraus83.github.io) und ist unter **https://www.thorsten-kraus.com/** erreichbar (eigene Domain `www.thorsten-kraus.com`, in Settings → Pages eingetragen; DNS: `www` als CNAME auf `thorstenkraus83.github.io`, A-Records der Hauptdomain auf 185.199.108–111.153). `thorsten-kraus.com` und `thorstenkraus83.github.io` leiten automatisch dorthin um. Eine `CNAME`-Datei ist beim Deployment über GitHub Actions nicht nötig.

Der Workflow `.github/workflows/deploy.yml` baut und veröffentlicht die Seite automatisch bei jedem Push auf `main` (manuell auch über „Run workflow“ im Tab *Actions*). Voraussetzung: Im Repository steht unter **Settings → Pages → Source** „GitHub Actions“.

```powershell
git add -A
git commit -m "Neuer Artikel"
git push
```

Nach etwa einer Minute ist die Änderung online.

Hinweise:
- `site` in `astro.config.mjs` muss zur tatsächlichen Adresse passen (bei eigener Domain dort ändern und unter Settings → Pages die Domain eintragen).
- Im kostenlosen GitHub-Tarif funktioniert Pages nur mit öffentlichen Repositories.
