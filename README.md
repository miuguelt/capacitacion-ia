# Aula de Inteligencia Artificial · Capacitación Práctica e Intensiva (4 Días)

Portal interactivo y guía metodológica integral para el desarrollo de una capacitación intensiva de cuatro días (7:00 a.m. a 5:00 p.m., 10 horas diarias con pausas y almuerzo) en inteligencia artificial aplicada para instructores y aprendices.

---

## 🚀 Cómo Iniciar la Web

La aplicación es una SPA moderna, accesible y ligera construida sin dependencias complejas. Puede ejecutarse de dos maneras:

1. **Uso directo sin servidor:**
   Haz doble clic sobre [`index.html`](index.html) para abrirla directamente en cualquier navegador moderno (Edge, Chrome, Firefox).
2. **Servidor local liviano:**
   ```powershell
   python -m http.server 34172
   ```
   Luego abre en tu navegador: `http://localhost:34172`.

---

## 🎯 Características Principales

* **Doble Perspectiva (Selector de Rol):**
  * **Modo Participante:** Visualización clara de objetivos, conceptos explicados sin tecnicismos innecesarios, instrucciones paso a paso, retos y botones para copiar prompts y código con un solo clic.
  * **Modo Facilitador (Instructor):** Activa tarjetas metodológicas destacadas en color ámbar con recomendaciones pedagógicas, guion para la pizarra, preguntas detonantes para abrir debate, dinámicas para combatir la fatiga post-almuerzo y criterios de observación rápida.
* **Cronograma Horario Riguroso:** Estructura canónica de 7:00 a.m. a 5:00 p.m., alternando teoría (20%), práctica guiada (80%) y pausas activas programadas.
* **Temporizador de Aula Integrado:** Cronómetro interactivo para controlar sprints de reto (30m/45m) y pausas activas (15m).
* **Módulo Especial Gemini Canvas Lab (13 posibilidades, 39 ejercicios):** Espacio de trabajo interactivo en pantalla dividida (Split Screen) que cubre 13 posibilidades de Gemini Canvas, cada una con tres ejercicios (A, B y C):
  1. Documentos y redacción editorial
  2. Prototipado web en vivo (HTML/CSS/JS reactivo)
  3. Matrices de decisión y Sheets exportables
  4. Diagramas de flujo Mermaid
  5. Diseño visual y maquetación UI/UX
  6. Edición quirúrgica por selección (Inline Prompting)
  7. Auditoría y refactorización de algoritmos (Python O(n))
  8. Guías didácticas y rúbricas analíticas de evaluación
  9. Consultas SQL complejas, pipelines ETL y modelado relacional
  10. Informes ejecutivos multifuente y dictámenes técnicos
  11. Visión multimodal: de boceto o pizarra a aplicación o flujograma
  12. Gem Studio: asistentes personalizados probados en Canvas
  13. Apps interactivas (simuladores, cuestionarios y juegos didácticos)
* **Simuladores Interactivos de Nueva Generación:**
  * **Gem Studio:** Diseñador y consola de prueba en vivo para asistentes personalizados (Gemini Gems / Custom GPTs) con guardrails de sistema, ejemplos pocos disparos (*few-shot*) y modo socrático.
  * **Simulador de Visión Multimodal:** Conversión en directo de bocetos dibujados a mano (cuaderno o tablero) en aplicaciones web funcionales con validación reactiva o flujogramas.
  * **Barra de Calibración Reactiva de Canvas:** Control de longitud de 5 niveles, ajuste de tono (formal, directo, académico, persuasivo) y calibración de audiencia (técnica vs ejecutiva).
* **Visualizadores de Resultados Esperados en Todos los Días:** Tarjetas interactivas con comparativas lado a lado entre el "Estándar de Oro" profesional y el "Antipatrón Deficiente", permitiendo que el aprendiz evalúe de inmediato la calidad de sus resultados.
* **Constructor Interactivo de Prompts CRTT+L:** Herramienta en vivo donde el usuario redacta Contexto, Rol, Tarea, Tono y Límites, en el mismo orden que los prompts de los ejercicios de Canvas, para generar un prompt listo para copiar.
* **Aprendizaje verificable:** Cada día abre con 4 objetivos medibles y su evidencia, y cierra con 5 preguntas con retroalimentación inmediata. El Banco de Recursos incluye un glosario buscable de 25 términos.
* **Ruta esencial de Canvas:** 6 ejercicios (unas 2 h 40 min) que cubren lo indispensable cuando no hay tiempo para los 39.
* **Módulo de Agent Skills (Día 3):** Comparación entre prompt, Gem, skill y agente; constructor y validador de `SKILL.md`; tres skills de ejemplo y lista de seguridad.
* **IA en suites ofimáticas (Día 1):** Usos de Gemini en Google Workspace y Copilot en Microsoft 365 con prompts CRTT+L por tarea.
* **Estaciones de productividad:** Una por día, más calculadora de tiempo ahorrado, revisión V.E.R.A. y kit de bolsillo imprimible.
* **Banco de Materiales Completo:** Todos los scripts de prueba (`.py` y `.ps1`), datasets (`.json`), plantillas web, guías de gobernanza y rúbricas de evaluación organizados en la carpeta `materiales/`.

---

## 📁 Estructura del Proyecto

```text
capacitacion-ia/
├── index.html                      # Portal web interactivo principal (10 modos de Canvas + Gem Studio)
├── css/
│   └── styles.css                  # Paleta de serenidad (verde salvia, pizarra y lino)
├── js/
│   ├── app.js                      # Controlador de la página: navegación, simulador, Gem Studio, temporizador
│   ├── canvas-possibilities.js     # Catálogo de las 13 posibilidades de Canvas
│   ├── canvas-exercises.js         # Banco de 39 ejercicios (A, B y C por posibilidad)
│   ├── canvas-nav.js, canvas-subnav.js, canvas-coverage.js, canvas-column-dnd.js
│   ├── dia3-module.js              # Agentes y automatización del Día 3
│   ├── skills-module.js            # Constructor y validador de SKILL.md
│   ├── productivity-module.js      # Estaciones de productividad y kit CRTT+L
│   ├── projects-hub.js             # Hub de proyectos (lista, kanban, bento)
│   └── learning-module.js          # Objetivos, preguntas de cierre, glosario, ruta esencial y CRTT+L
├── assets/
│   └── images/canvas/              # 13 reconstrucciones del resultado esperado, una por posibilidad
├── materiales/                     # Insumos y recursos para la formación
│   ├── dia1_prompting/             # Casos de estudio y banco canónico de prompts con salidas
│   ├── dia2_multimedia/            # Guías para Ideogram, video y guion de microcápsula
│   ├── dia3_agentes_web/           # Generador de 200 archivos, organizador, panel web y 3 skills de ejemplo
│   ├── dia4_agentes_integrador/    # System prompt de tutor socrático y rúbrica Demo Day
│   └── gemini_canvas/              # Guía de Canvas, banco JSON (13 posibilidades, 39 ejercicios) e insumos
├── guide.manifest.json             # Manifiesto curricular de DevBrain
├── deliverables.registry.json      # Registro de los entregables
├── scripts/                        # Exportación del banco JSON y generación de imágenes
├── docs/                           # Arquitectura (ADR), verificaciones y evidencias visuales
├── tests/                          # Pruebas de Node.js (node:test) y de integración (pytest)
└── README.md
```

---

## 🧪 Pruebas Automatizadas

Para ejecutar la suite de pruebas:
```powershell
# Módulos JS con compuerta de cobertura del 100 % (ver .github/workflows/tests.yml)
node --test tests/*.test.cjs
# Integridad del portal, materiales y banco JSON
python -m pytest -q tests
```

Los archivos `tests/harness_*` son pruebas de estrés manuales y no se ejecutan en CI.

---

## 🏛️ Registro en DevBrain
* **Nombre de proyecto:** `capacitacion-ia`
* **Tipo:** `static`
* **Puerto asignado:** `34172`
* **Ruta local:** `c:\Users\Miguel\Documents\Aplicaciones\_projects\capacitacion-ia`
