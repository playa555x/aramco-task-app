# Aramco Task Management System

Eine vollständige Web-Anwendung zur Verwaltung von Aramco Deal Tasks mit Datenbank-Persistierung.

## Features

✅ **Persistente Datenspeicherung** - Alle Änderungen werden in PostgreSQL gespeichert
✅ **Echtzeit-Updates** - Checkbox-Status wird sofort gespeichert
✅ **Kommentar-System** - Kommentare hinzufügen/löschen mit Timestamps
✅ **Responsive Design** - Funktioniert auf Desktop und Mobile
✅ **Print-optimiert** - Perfekt für A4-Druck formatiert
✅ **Modern Stack** - Next.js 15, React 19, TypeScript, Prisma, TailwindCSS

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL mit Prisma ORM
- **Deployment**: Vercel (empfohlen) oder Netlify

## Lokale Installation

### 1. Dependencies installieren

```bash
bun install
# oder
npm install
```

### 2. Datenbank einrichten

**Option A: Lokale PostgreSQL Datenbank**

```bash
# PostgreSQL installieren (falls noch nicht vorhanden)
# Dann Datenbank erstellen:
createdb aramco_tasks

# .env Datei bearbeiten:
DATABASE_URL="postgresql://username:password@localhost:5432/aramco_tasks?schema=public"
```

**Option B: Cloud Datenbank (empfohlen für Deployment)**

Erstelle eine kostenlose Datenbank bei einem dieser Anbieter:
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)
- [Supabase](https://supabase.com/)
- [Neon](https://neon.tech/)
- [Railway](https://railway.app/)

Dann `.env` mit dem Connection String aktualisieren.

### 3. Datenbank initialisieren

```bash
# Schema in Datenbank pushen
bun prisma db push

# Datenbank mit Tasks befüllen
bun prisma db seed
```

### 4. Development Server starten

```bash
bun dev
# oder
npm run dev
```

Öffne [http://localhost:3000](http://localhost:3000) im Browser.

## Deployment auf Vercel (Empfohlen)

### Schritt 1: Vercel Account erstellen
- Gehe zu [vercel.com](https://vercel.com)
- Melde dich mit GitHub an

### Schritt 2: Datenbank erstellen
1. Gehe zu [Vercel Storage](https://vercel.com/dashboard/stores)
2. Erstelle eine neue **Postgres Database**
3. Kopiere den `DATABASE_URL` Connection String

### Schritt 3: GitHub Repository erstellen
```bash
cd aramco-task-app
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/aramco-task-app.git
git push -u origin main
```

### Schritt 4: Auf Vercel deployen
1. Gehe zu [vercel.com/new](https://vercel.com/new)
2. Importiere dein GitHub Repository
3. Füge die Environment Variable hinzu:
   - Key: `DATABASE_URL`
   - Value: [Dein Postgres Connection String]
4. Klicke auf **Deploy**

### Schritt 5: Datenbank initialisieren (nach erstem Deploy)
```bash
# Im Terminal:
vercel env pull
bun prisma db push
bun prisma db seed
```

## Deployment auf Netlify

Netlify benötigt ein paar zusätzliche Konfigurationen für Next.js:

### 1. `netlify.toml` erstellen
Die Datei ist bereits im Projekt enthalten.

### 2. Datenbank einrichten
- Erstelle eine Cloud-Datenbank (Supabase, Neon, Railway)
- Füge `DATABASE_URL` als Environment Variable in Netlify hinzu

### 3. Build Commands in Netlify
- Build Command: `npm run build`
- Publish Directory: `.next`

### 4. Nach Deployment
```bash
netlify env:import .env
npm run db:push
```

## Prisma Studio (Datenbank-Browser)

Um deine Datenbank visuell zu verwalten:

```bash
bun prisma studio
```

Öffnet eine Web-UI auf [http://localhost:5555](http://localhost:5555)

## API Endpunkte

### Tasks
- `GET /api/tasks` - Alle Tasks abrufen
- `GET /api/tasks/[taskId]` - Einzelnen Task abrufen
- `PATCH /api/tasks/[taskId]` - Task aktualisieren
- `POST /api/tasks` - Neuen Task erstellen
- `DELETE /api/tasks/[taskId]` - Task löschen

### Comments
- `GET /api/comments?taskId=[id]` - Kommentare für Task abrufen
- `POST /api/comments` - Kommentar hinzufügen
- `DELETE /api/comments/[commentId]` - Kommentar löschen
- `PATCH /api/comments/[commentId]` - Kommentar bearbeiten

## Datenbank Schema

```prisma
model Task {
  id          String    @id @default(cuid())
  taskId      String    @unique
  title       String
  responsible String
  deadline    String
  phase       String
  priority    String?
  isCompleted Boolean   @default(false)
  comments    Comment[]
}

model Comment {
  id        String   @id @default(cuid())
  commentId String   @unique
  taskId    String
  text      String
  timestamp DateTime
  task      Task     @relation(fields: [taskId], references: [taskId])
}
```

## Troubleshooting

### Fehler: "Can't reach database server"
- Überprüfe deine `DATABASE_URL` in `.env`
- Stelle sicher, dass PostgreSQL läuft

### Fehler: "Table does not exist"
```bash
bun prisma db push
```

### Keine Tasks sichtbar
```bash
bun prisma db seed
```

### TypeScript Fehler
```bash
bun prisma generate
```

## Weiterentwicklung

Mögliche Erweiterungen:
- [ ] Benutzer-Authentifizierung (NextAuth.js)
- [ ] Echtzeit-Updates (WebSockets/Pusher)
- [ ] E-Mail-Benachrichtigungen bei Deadline
- [ ] Export zu PDF/Excel
- [ ] Audit-Log für alle Änderungen
- [ ] Task-Zuweisungen mit Benutzerrollen

## Support

Bei Fragen oder Problemen öffne ein Issue im Repository.

## Lizenz

Proprietary - Confidential
