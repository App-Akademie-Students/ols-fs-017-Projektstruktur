This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Datenbank (SQLite)

Schema und Beispieldaten (3 Kurse aus der Python-Variante) anlegen:

```bash
npm run db:init
```

- Voraussetzung: Node.js 24 oder neuer (eingebautes `node:sqlite`, keine zusätzliche Abhängigkeit).
- Der Befehl ist idempotent: Er legt die Tabellen `courses` und `bookmarks` nur an, wenn sie fehlen, und fügt Kurse nur ein, wenn ihre `id` noch nicht existiert. Mehrfaches Ausführen erzeugt keine Duplikate.
- Die Datei liegt unter `data/course_app.db` (lokal, per `.gitignore` ausgeschlossen). Mit der Umgebungsvariable `COURSE_APP_DB` lässt sich ein anderer Pfad setzen.
- `bookmarks.course_id` ist Primärschlüssel und Fremdschlüssel auf `courses.id` (`PRAGMA foreign_keys = ON` wird bei jeder Verbindung gesetzt).

## Starten

Einmalig die Datenbank anlegen, danach den Server starten (Node.js 24 oder neuer):

```bash
npm install
npm run db:init   # Schema und Beispieldaten, mehrfach ausführbar
```

Entwicklung:

```bash
npm run dev       # http://localhost:3000
```

Produktionsbuild:

```bash
npm run build
npm run start     # http://localhost:3000
```

Weitere Befehle: `npm test` (Unit- und Repository-Tests), `npm run lint`.

Die Startseite zeigt den Kurskatalog und die Merkliste. Die REST-Schnittstelle liegt unter `/api/courses`, `/api/bookmarks` und `PUT /api/bookmarks/{courseId}`.
