"""
Pruebas de integridad de la interfaz web index.html y sus recursos.
"""

from pathlib import Path
import pytest

BASE_DIR = Path(__file__).resolve().parent.parent

def test_index_html_exists():
    index_file = BASE_DIR / "index.html"
    assert index_file.exists(), "index.html debe existir en la raíz"
    
    html = index_file.read_text(encoding="utf-8")
    assert '<html lang="es-CO"' in html, "Debe tener idioma es-CO"
    assert 'id="role-learner"' in html, "Debe tener botón de modo participante"
    assert 'id="role-instructor"' in html, "Debe tener botón de modo facilitador"
    assert 'id="timer-display"' in html, "Debe tener el display del temporizador"

def test_index_html_has_all_page_views():
    index_file = BASE_DIR / "index.html"
    html = index_file.read_text(encoding="utf-8")
    
    expected_views = ['id="inicio"', 'id="dia-1"', 'id="gemini-canvas"', 'id="dia-2"', 'id="dia-3"', 'id="dia-4"', 'id="materiales"']
    for v in expected_views:
        assert v in html, f"La vista {v} debe estar presente en el HTML"

def test_prompt_builder_elements_exist():
    index_file = BASE_DIR / "index.html"
    html = index_file.read_text(encoding="utf-8")
    
    assert 'id="prompt-builder-form"' in html
    assert 'id="p-rol"' in html
    assert 'id="p-contexto"' in html
    assert 'id="p-instruccion"' in html
    assert 'id="p-restricciones"' in html
    assert 'id="p-formato"' in html
    assert 'id="p-tono"' in html
    # Orden canónico CRTT+L: Contexto, Rol, Tarea, Tono y Límites.
    order = [html.index(f'id="{i}"') for i in ("p-contexto", "p-rol", "p-instruccion", "p-tono", "p-restricciones")]
    assert order == sorted(order), "El constructor debe seguir el orden Contexto, Rol, Tarea, Tono y Límites"
    assert 'id="generated-prompt-output"' in html

def test_css_and_js_files_exist():
    assert (BASE_DIR / "css" / "styles.css").exists()
    assert (BASE_DIR / "js" / "app.js").exists()

def test_command_palette_elements_exist():
    """Valida la presencia y accesibilidad de la paleta de comandos rápida (Ctrl + K)."""
    index_file = BASE_DIR / "index.html"
    html = index_file.read_text(encoding="utf-8")
    js_file = BASE_DIR / "js" / "app.js"
    js_text = js_file.read_text(encoding="utf-8")
    css_file = BASE_DIR / "css" / "styles.css"
    css_text = css_file.read_text(encoding="utf-8")
    
    assert 'id="btn-open-command-palette"' in html, "Debe existir el botón disparador en el topbar"
    assert 'id="modal-command-palette"' in html, "Debe existir el modal dialog de la paleta"
    assert 'id="cmd-palette-input"' in html, "Debe existir el input de búsqueda de comandos"
    assert 'id="btn-close-cmd-palette"' in html, "Debe existir el botón para cerrar la paleta"
    assert 'id="cmd-palette-results"' in html, "Debe existir el contenedor de resultados"
    assert 'role="dialog"' in html and 'aria-modal="true"' in html
    
    assert "initCommandPalette" in js_text, "app.js debe definir initCommandPalette"
    assert "window.openCommandPalette" in js_text, "app.js debe exponer window.openCommandPalette"
    assert ".command-palette-backdrop" in css_text, "styles.css debe incluir estilos de la paleta"
    assert ".command-item" in css_text, "styles.css debe incluir estilos para los items de comando"

def test_prompt_health_meter_elements_exist():
    """Valida la barra interactiva de salud heurística del prompt CRTT+L."""
    index_file = BASE_DIR / "index.html"
    html = index_file.read_text(encoding="utf-8")
    js_file = BASE_DIR / "js" / "app.js"
    js_text = js_file.read_text(encoding="utf-8")
    
    health_ids = [
        "prompt-health-card",
        "prompt-health-score",
        "prompt-health-fill",
        "prompt-health-tip",
        "req-r",
        "req-c",
        "req-i",
        "req-res",
        "req-t"
    ]
    for hid in health_ids:
        assert f'id="{hid}"' in html, f"El elemento de salud de prompt #{hid} debe existir en el HTML"
        
    assert "updatePromptHealth" in js_text, "app.js debe calcular en caliente la salud del prompt"


def test_readme_counts_match_canvas_data():
    """El README debe declarar las cifras reales del banco de Canvas para no desfasarse."""
    import json, shutil, subprocess
    import pytest
    node = shutil.which("node")
    if not node:
        pytest.skip("Node.js no está disponible")
    script = (
        "const p=require(process.argv[1]).CANVAS_POSSIBILITIES;"
        "const e=require(process.argv[2]).CANVAS_EXERCISES;"
        "process.stdout.write(JSON.stringify({p:Object.keys(p).length,"
        "e:Object.values(e).reduce((a,v)=>a+v.length,0)}));"
    )
    out = subprocess.run(
        [node, "-e", script, str(BASE_DIR / "js" / "canvas-possibilities.js"), str(BASE_DIR / "js" / "canvas-exercises.js")],
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    counts = json.loads(out.stdout)
    readme = (BASE_DIR / "README.md").read_text(encoding="utf-8")
    assert f"{counts['p']} posibilidades, {counts['e']} ejercicios" in readme, counts
    images = len(list((BASE_DIR / "assets" / "images" / "canvas").glob("*.jpg")))
    assert f"{images} reconstrucciones" in readme, images
    assert not (BASE_DIR / "src").exists(), "El portal tiene una sola fuente: no deben volver las réplicas en src/"


def test_contenido_actualizado_dia2_y_gobernanza():
    """Evita que vuelvan afirmaciones desactualizadas y exige el marco legal vigente."""
    html = (BASE_DIR / "index.html").read_text(encoding="utf-8")
    gobernanza = (BASE_DIR / "materiales" / "dia4_agentes_integrador" / "guia_gobernanza_sesgos_corporativos.md").read_text(encoding="utf-8")
    app = (BASE_DIR / "js" / "app.js").read_text(encoding="utf-8")
    # La temperatura no mitiga el sesgo y no existe en la app de chat.
    assert "fija temperatura baja" not in html
    assert "no elimina el sesgo" in html and "no elimina el sesgo" in gobernanza
    # Día 2: herramientas vigentes y contenido sintético responsable.
    assert "la mayoría de IAs deforman el texto" not in html
    assert "Veo 2" not in app and "Imagen 3" not in app
    assert 'id="dia2-contenido-sintetico"' in html and "SynthID" in html
    # Marco legal colombiano vigente.
    for norma in ["Ley 1581 de 2012", "Ley 2502 de 2025", "CONPES 4144", "025 de 2026"]:
        assert norma in html, norma
        assert norma in gobernanza, norma


def test_modulo_de_aprendizaje_en_la_pagina():
    """Objetivos y preguntas de cierre en cada día, glosario y ruta esencial de Canvas."""
    html = (BASE_DIR / "index.html").read_text(encoding="utf-8")
    import re
    for day in (1, 2, 3, 4):
        start = html.index(f'<section class="page-view" id="dia-{day}">')
        section = html[start:html.index('<section class="page-view"', start + 1)]
        assert f'data-learning-objectives="{day}"' in section, f"Día {day}: faltan los objetivos"
        assert f'data-learning-quiz="{day}"' in section, f"Día {day}: faltan las preguntas de cierre"
        assert section.index("data-learning-objectives") < section.index("data-learning-quiz")
    assert 'id="learning-glossary-search"' in html and 'id="learning-glossary-results"' in html
    assert 'id="canvas-essential-route"' in html
    assert html.index('src="js/canvas-exercises.js"') < html.index('src="js/learning-module.js"') < html.index('src="js/app.js"')
    app = (BASE_DIR / "js" / "app.js").read_text(encoding="utf-8")
    assert "initLearningModule();" in app and "composeCrttlPrompt(values)" in app
