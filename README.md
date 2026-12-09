# Market Radar

Radar privado de oportunidades de inversión para un único usuario. La interfaz debe ser muy sencilla: **COMPRAR hasta un precio**, **MANTENER/ESPERAR** o **VENDER a un precio objetivo**. El sistema no ejecuta órdenes ni gestiona una cartera real.

## Cómo decide

- Los precios, indicadores y niveles se calculan con datos observados y reglas deterministas.
- La IA debe interpretar noticias, resultados y filings: identificar el hecho, la empresa afectada, si es positivo/negativo, horizonte, materialidad y fiabilidad de la fuente.
- La IA no inventa precios, no decide por sí sola una compra y debe abstenerse ante ambigüedad, noticias antiguas o falta de confirmación.
- Las señales se guardan antes de conocer su evolución y se evalúan después; los fallos también permanecen en el histórico.

## Restricciones no negociables

- Coste total: **0 €**. Sin tarjetas, trials convertibles, cuotas de pago ni cargos automáticos.
- Revisar derechos de uso, automatización y retención de cada fuente. No almacenar OHLCV crudo ni publicar datos.
- Un único usuario privado. No compartir señales ni datos.
- No ejecutar operaciones automáticamente.
- La rama de desarrollo es `research/explorer-design-2026-11-24`. No modificar `main` ni fusionar.

## Estado funcional actual

- Servidor Node local, sin paquetes npm adicionales, en `127.0.0.1:8787`; consulta GDELT y Ollama local para noticias.
- Escaneo EOD piloto de NVDA, MSFT, META, AMZN y CNI mediante una petición multi-símbolo de Alpaca IEX por sesión.
- Motor técnico experimental `technical-v0.1`; todavía no validado con backtesting.
- Ledger local `data/radar-history.json`, ignorado por Git: registra señales y retornos porcentuales observados; no persiste barras OHLCV.
- Seguimiento de objetivos/invalidación y evaluaciones a 1/5/10/30/90 sesiones, siempre que el servidor permanezca encendido y observe cada sesión.
- La interfaz muestra datos reales del universo piloto y elimina las tarjetas ficticias del radar/histórico.
- **Noticias/IA (integración inicial):** GDELT descubre titulares recientes y Ollama local los clasifica con JSON Schema; sólo se envían titulares y metadatos, nunca el texto completo. La IA no crea compras ni precios. Si no hay noticias/modelo o falta evidencia primaria reciente (confianza ≥0,65, sin rumor ni confirmación pendiente), bloquea nuevas compras. Un riesgo negativo de alta materialidad sólo invalida señales si supera el umbral alto de confianza y procede de una fuente primaria potencial del mismo emisor. Esta capa aún no está validada.

El feed IEX no es consolidado. Las señales actuales son experimentales y no deben tratarse como recomendaciones fiables hasta superar validación fuera de muestra. La clasificación de titulares por el modelo local tampoco equivale a verificación factual.

## Arranque local

Requisitos: Node.js 18+, claves Paper de Alpaca en `.env.local` (nunca compartirlas ni subirlas), Ollama local con `qwen2.5:3b` descargado y, opcionalmente, `SEC_USER_AGENT` con un identificador y correo de contacto propio para consultar EDGAR. Si falta `SEC_USER_AGENT`, SEC se omite; GDELT sigue disponible. El modelo no se descarga automáticamente y puede cambiarse con `OLLAMA_MODEL`.

Desde la raíz del repositorio:

```powershell
node scripts/market-radar-server.mjs
```

Abrir http://127.0.0.1:8787. El servidor realiza un escaneo al arrancar y vuelve a comprobar cada 30 minutos; sólo solicita datos cuando cambia la sesión EOD disponible. Para registrar cada sesión, el proceso debe permanecer ejecutándose y el ordenador encendido.

## Pruebas

```powershell
node --test
```

Las pruebas usan datos sintéticos y mocks; no son un backtest ni validan rentabilidad. La suite de 22 tests pasó en un harness Node 22 aislado con los contenidos recuperados de esta rama; falta repetir `node --test` en el checkout local y hacer pruebas de integración con Ollama/SEC/GDELT.

## Documentación

- [Especificación de producto](docs/PRODUCT_SPEC.md)
- [Arquitectura](docs/ARCHITECTURE.md)
- [Fuentes y licencias](docs/DATA_SOURCES.md)
- [Validación y backtesting](docs/VALIDATION.md)
- [Decisiones](docs/DECISIONS.md)
- [Plan de ejecución](docs/NEXT_STEPS.md)
- [Protocolo de trabajo y relevo](docs/WORKFLOW.md)
- [Guía del prototipo](prototype/README.md)


## Arquitectura cloud objetivo — evaluación 05-12-2026

Se ha evaluado una arquitectura candidata sin PC encendido: Cloudflare Pages + Workers/Cron + D1 + Workers AI + Access, con Telegram opcional. **No está aprobada para producción todavía**: faltan alta Free sin tarjeta, selección de un modelo IA vigente y pruebas de CPU/cuotas. GitHub Actions no se usará como scheduler del radar. Ver [revisión de arquitectura cloud gratuita](docs/CLOUD_FREE_ARCHITECTURE_REVIEW_2026-12-05.md).


## Prototipo cloud local — 06-12-2026

Esqueleto Cloudflare Worker en cloud/, configuración local wrangler.toml y migración derivada D1. No desplegado ni aprobado para producción. Modelo AI no fijado; compras bloqueadas. Ejecutar node --test para pruebas unitarias con mocks. Ver docs/CLOUD_FREE_ARCHITECTURE_REVIEW_2026-12-05.md y cambios cloud en arquitectura/próximos pasos.

Emulación local con Wrangler 4.171.0 (descarga una herramienta; no despliega):

npm exec --yes --package=wrangler@4.171.0 -- wrangler d1 migrations apply market-radar --local
npm exec --yes --package=wrangler@4.171.0 -- wrangler dev --local


## Auditoría del vertical slice — 09-12-2026

La revisión del código cloud y sus pendientes está en [docs/CLOUD_VERTICAL_SLICE_AUDIT_2026-12-09.md](docs/CLOUD_VERTICAL_SLICE_AUDIT_2026-12-09.md). El slice ya existe; la auditoría detecta pendientes de contrato UI, histórico derivado y verificación real de CPU/Access. No desplegado ni probado contra proveedores.
