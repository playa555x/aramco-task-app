# 📁 Projektstruktur

```
aramco-task-app/
├── 📂 app/                          # Next.js App Router
│   ├── 📂 api/                      # Backend API Routes
│   │   ├── 📂 tasks/
│   │   │   ├── route.ts             # GET/POST /api/tasks
│   │   │   └── 📂 [taskId]/
│   │   │       └── route.ts         # GET/PATCH/DELETE /api/tasks/:id
│   │   └── 📂 comments/
│   │       ├── route.ts             # GET/POST /api/comments
│   │       └── 📂 [commentId]/
│   │           └── route.ts         # PATCH/DELETE /api/comments/:id
│   ├── layout.tsx                   # Root Layout (HTML wrapper)
│   ├── page.tsx                     # Homepage (Task List)
│   └── globals.css                  # Global Styles + TailwindCSS
│
├── 📂 components/                   # React Components
│   ├── Header.tsx                   # App Header mit CONFIDENTIAL Banner
│   ├── PhaseSection.tsx             # Phase Container (z.B. Phase 1-6)
│   ├── TaskRow.tsx                  # Einzelner Task mit Checkbox
│   └── CommentSection.tsx           # Kommentar-Formular & Liste
│
├── 📂 prisma/                       # Datenbank
│   ├── schema.prisma                # Database Schema (Tasks + Comments)
│   └── seed.ts                      # Initial Data (23 Tasks)
│
├── 📂 lib/                          # Utilities
│   └── prisma.ts                    # Prisma Client Singleton
│
├── 📂 types/                        # TypeScript Types
│   └── index.ts                     # Task, Comment, Phase interfaces
│
├── 📄 .env                          # Environment Variables (DATABASE_URL)
├── 📄 .env.example                  # Template für .env
├── 📄 package.json                  # Dependencies & Scripts
├── 📄 tsconfig.json                 # TypeScript Configuration
├── 📄 tailwind.config.ts            # TailwindCSS Configuration
├── 📄 next.config.ts                # Next.js Configuration
├── 📄 netlify.toml                  # Netlify Deployment Config
├── 📄 README.md                     # Haupt-Dokumentation
├── 📄 DEPLOYMENT.md                 # Schnell-Deployment Guide
└── 📄 PROJECT-STRUCTURE.md          # Diese Datei
```

## 🏗️ Architektur

### Frontend (React/Next.js)
```
User Interface (Browser)
    ↓
app/page.tsx (Main Page)
    ↓
├── Header Component
├── PhaseSection Component (x6)
│   └── TaskRow Component (x23)
│       └── CommentSection Component
│           ├── Existing Comments
│           └── Add Comment Form
```

### Backend (Next.js API Routes)
```
API Routes
    ↓
├── /api/tasks
│   ├── GET    → Alle Tasks abrufen
│   ├── POST   → Neuen Task erstellen
│   └── /[taskId]
│       ├── GET    → Task abrufen
│       ├── PATCH  → Task aktualisieren
│       └── DELETE → Task löschen
│
└── /api/comments
    ├── GET    → Kommentare für Task
    ├── POST   → Kommentar hinzufügen
    └── /[commentId]
        ├── PATCH  → Kommentar bearbeiten
        └── DELETE → Kommentar löschen
```

### Datenbank (PostgreSQL via Prisma)
```
Database Schema:
    ↓
┌─────────────────────┐
│       Task          │
├─────────────────────┤
│ id (PK)             │
│ taskId (unique)     │
│ title               │
│ responsible         │
│ deadline            │
│ phase               │
│ priority            │
│ isCompleted         │
│ createdAt           │
│ updatedAt           │
└─────────────────────┘
         ↓ 1:N
┌─────────────────────┐
│      Comment        │
├─────────────────────┤
│ id (PK)             │
│ commentId (unique)  │
│ taskId (FK)         │
│ text                │
│ timestamp           │
│ createdAt           │
└─────────────────────┘
```

## 🔄 Datenfluss

### Task Status aktualisieren:
```
1. User klickt Checkbox
   ↓
2. TaskRow.tsx → onTaskUpdate()
   ↓
3. page.tsx → handleTaskUpdate()
   ↓
4. PATCH /api/tasks/[taskId]
   ↓
5. Prisma → Database UPDATE
   ↓
6. Response → Updated Task
   ↓
7. State Update → Re-render
```

### Kommentar hinzufügen:
```
1. User schreibt Kommentar + Enter
   ↓
2. CommentSection.tsx → handleSubmit()
   ↓
3. page.tsx → handleCommentAdd()
   ↓
4. POST /api/comments
   ↓
5. Prisma → Database INSERT
   ↓
6. Response → New Comment
   ↓
7. fetchTasks() → Refresh all data
   ↓
8. State Update → Re-render
```

## 🎨 Styling System

- **TailwindCSS** für alle Styles
- **Responsive** Design (mobile-first)
- **Print-optimiert** für A4-Format
- **Dark Mode** Support via CSS Variables

### Color Scheme:
- **Primary**: Grau 900 (Header)
- **Danger**: Rot 600 (CONFIDENTIAL Banner)
- **Success**: Grün 600 (Completed Tasks)
- **Info**: Blau 600 (Comments)
- **Priority Badges**:
  - CRITICAL → Rot 600
  - HIGH → Orange 500
  - MEDIUM → Blau 500

## 📦 Key Dependencies

| Package | Version | Zweck |
|---------|---------|-------|
| next | ^15.1.0 | React Framework |
| react | ^19.0.0 | UI Library |
| @prisma/client | ^6.2.0 | Database ORM |
| tailwindcss | ^3.4.17 | CSS Framework |
| typescript | ^5.7.2 | Type Safety |
| date-fns | ^4.1.0 | Date Formatting |

## 🔐 Sicherheit

- ✅ Environment Variables für DB Credentials
- ✅ Prisma ORM verhindert SQL Injection
- ✅ TypeScript für Type Safety
- ✅ Input Validation auf API Level
- ⚠️ TODO: Authentication (NextAuth.js)
- ⚠️ TODO: Authorization (Role-based Access)

## 🚀 Performance

- **Server Components** für statische Inhalte
- **Client Components** nur für Interaktivität
- **API Routes** mit Prisma Connection Pooling
- **Next.js Caching** für optimale Ladezeiten

## 📈 Skalierung

Aktuelle Architektur unterstützt:
- ✅ Bis zu 10.000 Tasks
- ✅ Bis zu 100.000 Comments
- ✅ Bis zu 100 gleichzeitige User

Für mehr:
- Implementiere Pagination
- Füge Redis Caching hinzu
- Verwende Vercel Edge Functions
- Optimiere Prisma Queries

---

**Dokumentation Stand**: Januar 2025
