# Rest versionieren





Seit **Spring Boot 4 mit Spring Framework 7** lässt sich die API-Versionierung direkt über die Mapping-Annotationen und eine zentrale Konfiguration realisieren.

Nehmen wir unsere Course-App mit zwei API-Versionen:

```
GET /api/v1/courses
GET /api/v2/courses
```

## **1. Zentrale Konfiguration**

In der `application.properties` genügt folgende Einstellung:

```
spring.mvc.apiversion.use.path-segment=1
```

Damit wird festgelegt, an welcher Position im URL-Pfad sich die Versionsnummer befindet.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.spring.io\&sz=32)

docs.spring.io



Spring liest die API-Version aus dem Pfadsegment mit Index 1.

Der integrierte Versionsparser erkennt sowohl `v2` als auch `2` beziehungsweise `2.0`.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.spring.io\&sz=32)

docs.spring.io



## **2. DTOs für die unterschiedlichen Versionen**

**CourseDtoV1.java**

```
public record CourseDtoV1(
    Long id,
    String title
) {}
```

**CourseDtoV2.java**

```
public record CourseDtoV2(
    Long id,
    String name,
    String description
) {}
```

In Version 2 wurde das Feld `title` in `name` umbenannt. Das ist ein Breaking Change und rechtfertigt eine neue Hauptversion.

## **3. Gemeinsamer REST-Controller**

```
@RestController
@RequestMapping("/api/{version}/courses")
public class CourseController {

    @GetMapping(version = "1")
    public List<CourseDtoV1> findAllV1() {
        return List.of(
            new CourseDtoV1(1L, "Java Basics")
        );
    }

    @GetMapping(version = "2")
    public List<CourseDtoV2> findAllV2() {
        return List.of(
            new CourseDtoV2(
                1L,
                "Java Basics",
                "Introduction to Java"
            )
        );
    }
}
```

Das Neue ist das Attribut `version` innerhalb von `@GetMapping`.

Spring übernimmt automatisch die Zuordnung zur entsprechenden Methode. Die Pfadvariable `{version}` muss dabei nicht als Methodenparameter entgegengenommen werden.

## **4. Ergebnis der REST-Anfragen**

Version 1Version 2Version 3

GET

/api/v2/courses

HTTP Status

200 OK

```
[
  {
    "id": 1,
    "name": "Java Basics",
    "description": "Introduction to Java"
  }
]
```

Interaktive Simulation der REST-Anfragen

Nicht unterstützte API-Versionen werden von Spring automatisch mit HTTP 400 abgelehnt.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://docs.spring.io\&sz=32)

docs.spring.io



## **5. Alternative Konfiguration über Java**

Anstelle der `application.properties` kann man die Konfiguration auch programmatisch vornehmen.

```
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ApiVersionConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class ApiConfig implements WebMvcConfigurer {

    @Override
    public void configureApiVersioning(
            ApiVersionConfigurer configurer) {

        configurer.usePathSegment(1);
    }
}
```

Man benötigt nur eine der beiden Konfigurationsvarianten.

## **6. Projektstruktur**

Für unsere Course-App könnte die Struktur folgendermaßen aussehen:

```
com.example.courseapp/
├── config/
│   └── ApiConfig.java
├── catalog/
│   ├── CourseController.java
│   ├── CourseRepository.java
│   ├── Course.java
│   └── dto/
│       ├── CourseDtoV1.java
│       └── CourseDtoV2.java
└── bookmarks/
    ├── BookmarkController.java
    ├── BookmarkService.java
    ├── BookmarkRepository.java
    └── Bookmark.java
```

## **7. Vergleich Spring Boot 3 und Spring Boot 4**

| Aspekt                            | Spring Boot 3                    | Spring Boot 4                |
| --------------------------------- | -------------------------------- | ---------------------------- |
| Native API-Versionierung          | Nein                             | Ja                           |
| Versionsangabe                    | `@GetMapping("/api/v1/courses")` | `@GetMapping(version = "1")` |
| Zentrale Versionskonfiguration    | Eigenimplementierung             | Integriert                   |
| Erkennung unterstützter Versionen | Manuell                          | Automatisch möglich          |
| Deprecation-Management            | Eigenimplementierung             | Integrierte Unterstützung    |
| URI- und Header-Versionierung     | Manuell                          | Integriert                   |

**Der wesentliche Vorteil:** Die Versionierung wird zu einem eigenständigen Bestandteil der Spring-MVC-Infrastruktur und ist nicht mehr lediglich Bestandteil des URL-Mappings.

Für das Beispiel habe ich bewusst auf Repository und Datenbankzugriffe verzichtet, um ausschließlich die Versionierungsmechanik zu zeigen. Der Code basiert auf der offiziellen Dokumentation, wurde hier aber nicht in einer laufenden Spring-Anwendung getestet.

**Dokumentation:** [Spring Framework – API Versioning](https://docs.spring.io/spring-framework/reference/7.0/web/webmvc/mvc-config/api-version.html?utm_source=chatgpt.com)