# Course App

Die Course App ist eine Mini-Webanwendung, mit der du Kurse ansehen und interessante Angebote in einer Merkliste speichern kannst. An diesem Beispiel verfolgst du den Weg vom Klick im Browser über die API bis zur Datenbank und lernst, welche Dateien und Module dafür zuständig sind.

## Backend einrichten

Windows (PowerShell):

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -e .
```

macOS / Linux:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -e .
```

Prüfung der Installation:

```bash
python -c "import course_app; print(course_app.__file__)"
```



## Anwendung starten

Backend (Terminal 1, aus `backend/` mit aktiver `.venv`, Port 8000):

```bash
python -m uvicorn course_app.main:app --port 8000
```

Frontend (Terminal 2, aus `frontend/`, Port 5173):

```bash
npm ci          # einmalig; beim ersten Anlegen: npm install
npm run dev     # Dev-Server, leitet /api per Vite-Proxy an http://localhost:8000
npm run build   # Typprüfung (tsc) und Produktions-Build nach frontend/dist
```

Danach im Browser <http://localhost:5173> öffnen. Ein anderes Backend-Ziel lässt sich über die Umgebungsvariable `API_PROXY_TARGET` setzen.

## Verzeichnisstruktur
```
course-app/
├── README.md
├── AGENTS.md
├── .gitignore
├── docs/
│   ├── architecture.md
│   └── api-contract.md
├── ai/
│   └── prompts/
│       └── review-bookmark-flow.md
├── backend/
│   ├── .venv/                         # Lokale Python-Umgebung
│   ├── course_app.db                  # Lokale SQLite-Datei nach Initialisierung
│   ├── pyproject.toml
│   ├── src/
│   │   └── course_app/
│   │       ├── __init__.py
│   │       ├── database.py           # SQLAlchemy-Konfiguration
│   │       ├── init_db.py            # Tabellen und Beispielkurse
│   │       ├── main.py               # FastAPI-Einstiegspunkt · Schritt 5
│   │       ├── catalog/
│   │       │   ├── __init__.py
│   │       │   ├── models.py
│   │       │   ├── repository.py
│   │       │   ├── schemas.py        # Schritt 5
│   │       │   └── router.py         # Schritt 5
│   │       └── bookmarks/
│   │           ├── __init__.py
│   │           ├── models.py
│   │           ├── repository.py
│   │           ├── service.py        # BookmarkService · Schritt 4
│   │           ├── schemas.py        # Schritt 5
│   │           └── router.py         # Schritt 5
│   └── tests/
│       ├── unit/
│       │   └── test_bookmark_service.py
│       └── integration/
│           ├── test_bookmark_repository.py
│           └── test_bookmarks_api.py # Schritt 5
└── frontend/                         # Schritt 6
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── src/
        ├── main.tsx
        ├── App.tsx
        ├── api.ts
        └── styles.css

```
## pyproject.toml
```
[project]
name = "course-app"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = [
    "sqlalchemy>=2.0",
    "fastapi>=0.110",
    "uvicorn>=0.29",
]

[project.optional-dependencies]
dev = ["pytest>=8", "httpx>=0.27"]

[tool.pytest.ini_options]
testpaths = ["tests"]

[build-system]
requires = ["setuptools>=68"]
build-backend = "setuptools.build_meta"

[tool.setuptools.packages.find]
where = ["src"]
```

