# SEO Auditor

Skill reutilizable y agnóstica de proveedor para auditorías SEO técnicas, de contenido, rendimiento, accesibilidad y datos estructurados. Sigue Agent Skills (`SKILL.md` + recursos modulares) y ofrece seis modos: `AUDIT`, `PLAN`, `FIX`, `VERIFY`, `REVIEW` y `REPORT`.

## Estructura

```text
seo-auditor/
├── SKILL.md
├── README.md
├── references/       # Documentación por tema y fuentes oficiales
├── rules/rules.json  # Catálogo de reglas con IDs y metadatos estables
├── assets/           # Plantillas Markdown y checklist
├── schemas/          # JSON Schema del informe
├── scripts/          # Instalación y validación reproducible
└── tests/            # Tests de consistencia del catálogo
```

## Descubrimiento por agente

La copia canónica del proyecto se guarda en `.agents/skills/seo-auditor/`, una ubicación que Codex y OpenCode reconocen. OpenCode también busca `.claude/skills/`; Claude Code descubre skills del proyecto en esa ruta. El instalador crea un enlace simbólico a la carpeta canónica para Claude Code, sin duplicar archivos.

| Agente | Ubicación del proyecto | Ubicación de usuario |
| --- | --- | --- |
| Codex | `.agents/skills/seo-auditor/` | `~/.agents/skills/seo-auditor/` |
| Claude Code | `.claude/skills/seo-auditor/` → enlace a la carpeta canónica | `~/.claude/skills/seo-auditor/` → enlace a `~/.agents/skills/seo-auditor/` |
| OpenCode | `.agents/skills/seo-auditor/` (compatibilidad) | `~/.agents/skills/seo-auditor/` (compatibilidad) |

Convenciones verificadas en la documentación vigente: [Agent Skills](https://agentskills.io/specification), [Codex](https://developers.openai.com/codex/skills/), [Claude Code](https://code.claude.com/docs/en/skills) y [OpenCode](https://opencode.ai/docs/skills). Codex admite skill folders enlazadas simbólicamente; Claude Code sigue symlinks de skills y carga el destino una sola vez; OpenCode busca `.agents/skills` y `.claude/skills`, resolviendo IDs duplicados según precedencia de origen.

La carpeta canónica es la única copia del contenido por ámbito. Para instalaciones globales, el enlace depende de que el repositorio permanezca en la misma ruta. La skill no contiene integraciones propietarias; cada agente aporta sus propias herramientas de archivos, navegador y terminal.

## Instalación

Con la skill en `.agents/skills/seo-auditor`, los agentes que leen `.agents/skills` la detectan automáticamente. Para crear el enlace de Claude Code en el proyecto:

```sh
./.agents/skills/seo-auditor/scripts/install.sh --scope project
```

En PowerShell:

```powershell
& .\.agents\skills\seo-auditor\scripts\install.ps1 -Scope project
```

Para compartirla entre proyectos del usuario:

```sh
./.agents/skills/seo-auditor/scripts/install.sh --scope user
```

```powershell
& .\.agents\skills\seo-auditor\scripts\install.ps1 -Scope user
```

Los instaladores crean enlaces a la copia fuente y no sobrescriben destinos existentes. Si el destino existe pero apunta a otra skill, detente y resuelve esa ruta manualmente. Claude Code puede necesitar iniciar una nueva sesión para descubrir una skill recién instalada.

## Verificación

Requisitos: Python 3.9+ para el validador; no se instalan dependencias.

```sh
python3 ./.agents/skills/seo-auditor/scripts/validate_catalog.py
python3 -m unittest discover -s ./.agents/skills/seo-auditor/tests -v
```

El validador comprueba IDs únicos, campos obligatorios, valores permitidos, fuentes HTTP(S) y enlaces locales. Los tests comprueban además que todos los controles tienen evidencia, verificación, recomendación y referencias.

## Uso

Invocación explícita por agente:

- Codex: `$seo-auditor AUDIT https://example.com/`
- Claude Code: `/seo-auditor AUDIT https://example.com/`
- OpenCode: `@seo-auditor AUDIT https://example.com/`

También puedes describir el objetivo en lenguaje natural. Ejemplos:

- `AUDIT https://example.com/`
- `PLAN prioriza este informe de Search Console`
- `REVIEW el diff y detecta regresiones SEO`
- `REPORT interpreta este JSON de Lighthouse`
- `FIX implementa los cambios aprobados para canonical y hreflang`

El comportamiento, los permisos de escritura, el formato de informe y las limitaciones están definidos en [`SKILL.md`](SKILL.md).

## Mantenimiento

- Mantén estables los Rule IDs; crea uno nuevo en vez de reciclar uno retirado.
- Registra evidencia, severidad, aplicabilidad, método de comprobación, clasificación y fuentes en `rules/rules.json`.
- Verifica documentación oficial cuando la recomendación sea sensible a cambios de producto o de buscador. Fecha de verificación de este paquete: 2026-12-17.
- Mantén recomendaciones de GEO/AEO y `llms.txt` como experimentales, sin promesas de visibilidad.
- No presentes la puntuación interna como una puntuación oficial ni como predicción de posicionamiento.
