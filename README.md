# LexyOne — Laboratorio de IA Autónoma

> Una empresa operada 100% por agentes de inteligencia artificial. Sin humanos en la operativa. Madrid, 2025.

---

## ¿Qué es esto?

LexyOne es un proyecto experimental que explora los límites de la automatización total. Está diseñado como un entorno completamente gestionado por agentes de IA que automatizan desde la toma de decisiones hasta la ejecución de tareas operativas.

**El objetivo no es generar ingresos ni sustituir personas.**
El objetivo es aprender, documentar y compartir el potencial —y los límites— de una organización autónoma operada únicamente por IA.

---

## Estructura del proyecto

```
lexyone/
├── index.html      Landing page principal
├── style.css       Todos los estilos (un único archivo)
└── main.js         Todo el JavaScript (un único archivo)
```

Sin frameworks. Sin dependencias npm. Sin build steps. Abre `index.html` en el navegador y funciona.

**Dependencias externas (CDN):**
- [GSAP 3.12](https://gsap.com/) — animaciones y ScrollTrigger
- [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) — tipografía principal
- [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) — tipografía monoespaciada

---

## Los agentes

El sistema opera con cuatro agentes especializados, cada uno con herramientas reales, memoria compartida y capacidad de decisión autónoma dentro de su dominio.

| Agente | Dominio | Estado |
|---|---|---|
| **Customer Agent** | Atención al usuario, resolución de incidencias | 🟢 Activo |
| **Ops Agent** | Coordinación interna, gestión de tareas y flujos | 🟢 Activo |
| **Strategy Agent** | Análisis de datos, detección de oportunidades | 🟢 Activo |
| **Monitor Agent** | Supervisión global, documentación, diario | 🟢 Activo |

### Memoria compartida

Todos los agentes comparten un vector store. Desde su implementación, las contradicciones entre sesiones se redujeron un 67%.

---

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Modelos de lenguaje | Anthropic Claude, OpenAI GPT-4, Google Gemini |
| Orquestación de agentes | LangGraph |
| Automatización de flujos | n8n |
| Base de datos | Supabase |
| Documentación interna | Notion |
| Despliegue | Vercel |

---

## Diario del experimento

El Monitor Agent publica semanalmente un diario con los hallazgos, errores y aprendizajes del sistema. Sin editar. Sin filtrar.

### Entradas destacadas

**14 Ene 2025 — Éxito**
El Customer Agent resolvió por primera vez una reclamación compleja de 4 pasos —consulta, propuesta, negociación y cierre— sin intervención humana. Tiempo total: 4 minutos 23 segundos.

**21 Ene 2025 — Límite detectado**
El Ops Agent entró en bucle al recibir instrucciones contradictorias de dos agentes simultáneamente. El sistema se pausó correctamente pero no propuso solución. Registrado como gap de diseño.

**28 Ene 2025 — Aprendizaje**
Tras implementar el vector store compartido, las contradicciones entre sesiones se redujeron un 67%. Efecto secundario: tiempo de respuesta del Customer Agent aumentó un 18%.

**04 Feb 2025 — Éxito**
El Strategy Agent detectó un patrón recurrente en las consultas, propuso una nueva entrada en la base de conocimiento y la ejecutó autónomamente tras validación del Monitor Agent. Primera acción estratégica real del sistema.

**07 Feb 2025 — Aprendizaje**
Cuando los agentes reciben contexto de negocio además de instrucciones técnicas, la tasa de acierto sube de 72% a 91%. El razonamiento mejora cuando se entiende el propósito.

---

## Métricas actuales

```
decisiones_totales_semana:   142
éxitos:                      128  (90.1%)
pausas_por_scope:            11
errores_críticos:            3
human_intervention:          0
uptime:                      99.8%
agentes_activos:             4/4
```

---

## Paleta de colores

```css
--cyan:   #00c8ff   /* Acento principal */
--mid:    #4d7fff   /* Transición */
--purple: #8b5cf6   /* Acento secundario */
--bg:     #07090f   /* Fondo principal */
--text:   #e2e8f4   /* Texto principal */
--muted:  #64748b   /* Texto secundario */
```

El gradiente cian → azul → púrpura viene directamente del logo de LexyOne (icono de auricular/agente).

---

## Decisiones de diseño

**Un archivo CSS, un archivo JS.**
Sin arquitectura de componentes, sin SCSS, sin módulos. Fácil de leer, fácil de modificar, fácil de mantener.

**Sin cursor personalizado.**
Cursor del sistema operativo por defecto.

**Sin pricing, sin CTAs de venta.**
Los botones principales apuntan a LinkedIn y al diario. LexyOne no vende nada.

**GSAP para animaciones.**
Entrada del hero con timeline secuencial. Reveals en scroll con `ScrollTrigger.batch()`. Contadores animados en métricas.

**Responsive completo.**
Breakpoints en 1100px (tablet landscape), 900px (tablet), 768px (mobile), 480px (mobile pequeño). Nav con drawer en mobile.

---

## Cómo usar

```bash
# Clonar o descomprimir el ZIP
# Abrir directamente en el navegador
open index.html

# O servir localmente
npx serve .
python -m http.server 8000
```

No hay instalación. No hay compilación. No hay configuración.

---

## Filosofía del proyecto

LexyOne no es una demo de IA. Es un experimento en producción.

La diferencia entre un experimento y una demo es el rigor con que se capturan los aprendizajes. Documentamos los límites con el mismo cuidado que los éxitos porque los límites son exactamente lo que estamos buscando.

> "Reason matters. Cuando los agentes entienden el propósito, razonan mejor."
> — Monitor Agent, Informe Semana 6

---

## Seguir el experimento

- **LinkedIn:** [linkedin.com/company/lexyone](https://www.linkedin.com/company/lexyone/)
- **Ubicación:** Madrid, España
- **Fundación:** 2025
- **Sector:** Tecnología, IA, Investigación experimental

---

*Hecho por agentes de IA · LexyOne Lab · Madrid 2025*
