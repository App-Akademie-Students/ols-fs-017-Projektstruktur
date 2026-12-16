
### 2 · Datenmodell und Datenbank

```
Schritt 2 Datenmodell und Datenbank
Ergänze SQLAlchemy 2, die SQLite-Konfiguration in database.py und die
ORM-Modelle Course und Bookmark in den jeweiligen Fachmodulen.

courses enthält id, title und description. bookmarks.course_id ist zugleich
Primärschlüssel und Fremdschlüssel auf courses.id. Ergänze init_db.py, das drei
Beispielkurse anlegt und vorhandene Daten erhält. Führe die Initialisierung
zweimal aus und prüfe, dass es weiterhin genau drei Beispielkurse gibt.
```

### 3 · Repository

```
Schritt 3 Repository
Erstelle CourseRepository zum Auflisten und Nachschlagen von Kursen sowie
BookmarkRepository zum Speichern und Lesen von Merkeinträgen. Wiederholtes
Speichern derselben Kurs-ID soll nur einen Eintrag ergeben.

Schreibe einen Integrationstest mit einer separaten SQLite-Testdatenbank.
Speichere einen Eintrag und lies ihn in einer neuen Session wieder aus.
```


> [!NOTE]
> **Nach Schritt 3 kannst du den Repository-Integrationstest ausführen.** Er prüft, ob ein Merkeintrag in einer separaten SQLite-Testdatenbank gespeichert und in einer neuen SQLAlchemy-Session wieder gelesen werden kann. FastAPI und React müssen dafür nicht laufen.
> 
> Führe aus `backend/` mit aktiver `.venv` aus:
> 
> ```
> python -m pytest tests/integration/test_bookmark_repository.py -v
> ```
> 
> Falls du das Projekt bisher nur mit `pip install -e .` installiert hast, installiere vorher die Testabhängigkeiten:
> 
> ```
> python -m pip install -e ".[dev]"
> ```
> 
> Der **Service-Test** kommt in Schritt 4 dazu, der **API-Test** in Schritt 5.



### 4 · Service

```
Schritt 4 - Service
Implementiere BookmarkService in bookmarks/service.py. Der Service prüft
über CourseRepository, ob ein Kurs existiert, und übergibt das Speichern
an BookmarkRepository.

Schreibe einen Unit-Test mit Test-Doubles. Prüfe, dass der Service bei
einer unbekannten Kurs-ID den Fehler meldet und keinen Schreibzugriff auslöst.
```

### 5 · HTTP-API

```
Schritt 5 HTTP-API
Ergänze die FastAPI-Anwendung in main.py, die Router und die Pydantic-Schemas.

GET /api/courses liefert {id, title, description} je Kurs.
GET /api/bookmarks liefert {course_id, title} je Merkeintrag.
PUT /api/bookmarks/{course_id} liefert 204 ohne Antwortkörper, auch bei
Wiederholung. Eine unbekannte Kurs-ID liefert 404.

Dokumentiere den Vertrag in docs/api-contract.md für die spätere Java-Version.
Prüfe mit einem API-Integrationstest, dass ein PUT im folgenden GET sichtbar ist.
```

### 6 · Frontend

```
Schritt 6 Frontend
Erstelle in frontend/ die Course App mit React, TypeScript und Vite.
Zeige links den Kurskatalog und rechts die Merkliste. Der Klick auf „Merken“
fügt den Kurs hinzu und aktualisiert beide Ansichten.

Bündele die Aufrufe in src/api.ts und leite /api über den Vite-Proxy an
FastAPI auf Port 8000 weiter. Ergänze die Start- und Build-Befehle im README.
Führe den Build aus und prüfe den Ablauf „Kurs merken“ im Browser.