# Market Radar

Radar privado para identificar y evaluar oportunidades en acciones cotizadas de EE. UU. y Europa. ETF y criptomonedas se mantienen en seguimiento separado. No es un broker, no gestiona carteras reales y no ejecuta órdenes.

## Objetivo del producto

Combinar datos reales de mercado, indicadores reproducibles e inteligencia artificial aplicada a noticias/resultados para detectar oportunidades de compra, espera o venta/evitar. Cada señal debe proponer, cuando haya evidencia suficiente, zona de entrada, máximo aceptable, objetivo, invalidación y horizonte temporal. La abstención es un resultado válido.

La IA interpreta y estructura evidencia; no inventa precios ni sustituye el motor cuantitativo determinista. Cada señal debe explicar hechos, inferencias, incertidumbre y fuentes, y conservarse para evaluación posterior.

## Principios
- Calidad y trazabilidad por encima de cantidad; abstención cuando falte evidencia.
- No perseguir precios: si se supera el máximo aceptable, marcar oportunidad perdida/esperar retroceso.
- Separar hechos confirmados, interpretación y reacción posterior del mercado.
- Conservar todas las señales, incluidas las fallidas.
- No presentar datos retrasados como cotizaciones ejecutables.
- No confundir datos de un venue o feed parcial con volumen consolidado.

## Estado actual y dirección

**Cambio de prioridad: construir producto funcional.** El prototipo de `prototype/` sigue siendo la base visual. Ya incorpora una integración local de NVDA con Alpaca IEX, indicadores deterministas y un primer motor técnico experimental v0.1 que clasifica compra potencial/esperar/evitar. El radar principal muestra exclusivamente el resultado real de NVDA; el resto de pantallas y activos continúa siendo demo. La estrategia no está validada y no debe interpretarse como recomendación de inversión.

**Restricción económica absoluta: 0 €.** Todo proveedor, API, modelo, hosting, almacenamiento, automatización y canal de alertas debe poder utilizarse gratuitamente. No tarjetas, pruebas de pago, cargos automáticos ni contratación. La gratuidad no sustituye la revisión de términos, licencias y derechos de automatización/retención.

No se exige resolver toda la cobertura europea antes de empezar. Arrancar con un pequeño universo USA real y ampliar mercado por mercado sólo cuando haya fuentes gratuitas aptas. La investigación europea queda aparcada salvo que desbloquee una integración concreta.

## Alcance
- Acciones USA y Europa; cobertura progresiva y declarada por mercado/MIC.
- ETF y cripto en seguimiento separado.
- Horizontes corto (1–10 días), medio (2 semanas–6 meses) y largo (6–36 meses).
- Un único usuario privado; sin redistribución.
- Dashboard web mobile-first; PWA cuando la base funcional esté estable.
- EOD diario en primera versión; sin intradía ni WebSockets.
- Histórico inmutable de señales y evaluación objetiva.
- Telegram/email sólo si pueden operar a coste cero.

## Prototipo visual

- [Abrir documentación del prototipo](prototype/README.md).
- [Código del prototipo](prototype/).

## Documentación de producto y ejecución
- [Especificación de producto](docs/PRODUCT_SPEC.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Diseño del Explorador](docs/EXPLORER_DESIGN.md)
- [Inteligencia de eventos](docs/EVENT_INTELLIGENCE.md)
- [Fuentes y licencias](docs/DATA_SOURCES.md)
- [Validación y backtesting](docs/VALIDATION.md)
- [Decisiones](docs/DECISIONS.md)
- [Plan de ejecución vigente](docs/NEXT_STEPS.md)
- [Protocolo de trabajo y relevo](docs/WORKFLOW.md)

## Investigación histórica

Los informes de proveedores europeos y el piloto Nasdaq Nordic se conservan como evidencia histórica. No son el plan de trabajo prioritario ni implican que esas fuentes estén aprobadas. Consultar sus conclusiones sólo cuando se evalúe una integración específica.

## Método de trabajo
- Esta rama es la línea de trabajo del proyecto; `main` no se modifica ni se fusiona.
- GitHub es la fuente persistente de verdad.
- Cada tarea sustancial empieza comprobando el estado de la rama y leyendo los documentos relevantes.
- Cada sesión debe producir avance tangible: código, prueba reproducible o decisión que desbloquee implementación.
- Actualizar documentación y decisiones junto con los cambios.
- Terminar cada chat con una pregunta concreta o un prompt de relevo completo.

## Regla de evidencia y seguridad
Cobertura, cuotas, timestamps, ajustes, licencias y permisos deben verificarse en documentación oficial o pruebas reproducibles. No publicar datos crudos ni credenciales. Los resultados son hipótesis informativas, no garantías de rentabilidad ni asesoramiento financiero.


## Primer vertical slice funcional

Se ha preparado la conexión de la ficha de **NVDA** a Alpaca Market Data API (EOD, feed IEX) mediante un servidor local Node.js sin dependencias. Normaliza y valida OHLCV/frescura y calcula SMA20/SMA50, RSI14, ATR14 y volatilidad anualizada de 20 sesiones. No genera todavía señales ni niveles de entrada/salida.

- Fuente y condiciones: [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md).
- Configuración y ejecución: [prototype/README.md](prototype/README.md).
- Pruebas: `node --test tests/alpaca-market-data.test.mjs`.
- El servidor escucha sólo en `127.0.0.1`; barras en memoria durante la respuesta, sin caché ni almacenamiento persistente ni publicación.
- La primera consulta real requiere claves Paper aportadas localmente por el titular. El resto de activos y vistas continúan siendo demo.
