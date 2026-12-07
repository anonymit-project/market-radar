# Relevo — Market Radar cloud vertical slice

Repositorio: https://github.com/anonymit-project/market-radar
Rama obligatoria: `research/explorer-design-2026-11-24`

Antes de continuar, vuelve a consultar GitHub. Este slice se desarrolló desde `fc77d3c4d7e19c3e3c7f20cd00745d8ef6eb47ab`, en una rama que se verificó con 229 commits ahead y 0 behind de main. No modificar main ni hacer merge.

## Objetivo y estado
Se implementó un primer Worker cloud modular en `cloud/` y una API lista para emulación local. El coste debe permanecer exactamente en 0 €. No se desplegó, no se creó cuenta/recurso, no se usó tarjeta, no se llamó a Alpaca/GDELT/Workers AI ni se consumieron cuotas. La arquitectura Cloudflare sigue candidata, no aprobada para producción.

## Leer primero
`README.md`, `docs/WORKFLOW.md`, `docs/DATA_SOURCES.md`, `docs/DECISIONS.md`, `docs/NEXT_STEPS.md`, `docs/ARCHITECTURE.md`, `docs/CLOUD_FREE_ARCHITECTURE_REVIEW_2026-12-05.md`.

## Trabajo realizado
- `cloud/worker.mjs`: API y Cron separados; cinco cron schedules acotados, uno por cada ticker USA (NVDA, MSFT, META, AMZN, CNI).
- `cloud/access.mjs`, `cloud/api.mjs`: JWT Cloudflare Access RS256/ES256, CORS limitado al Pages origin configurado y ruta `/api/radar` compatible con tarjetas del prototipo.
- `cloud/adapters/`: Alpaca IEX, GDELT metadata y Workers AI detrás de interfaces inyectables.
- `cloud/persistence/ledger.mjs`, `cloud/migrations/0001_signal_ledger.sql`: señales y clasificaciones derivadas; no OHLCV ni cuerpos de noticias/prompts.
- `cloud/scan.mjs`: valida/calcúla con el motor determinista existente. En este prototipo sólo emite ESPERAR/ABSTENERSE; no presentar compras experimentales como fiables.
- `wrangler.toml`: Worker/D1/crons; AI adapter only, with no local AI binding because local Wrangler calls AI remotely. El model id se inyectaría manualmente a runtime después de revisar vigencia, licencia, cuota y ausencia de facturación; no se fijó ninguno.
- `prototype/app.js`: admite `window.MARKET_RADAR_API_URL`; vacío mantiene uso local actual.
- Tests Node con mocks. Resultado inicial: `node --test`, 33/33 passed (Node v24.18.0). CPU síncrono local medido <10 ms, sólo una referencia, no sustituye al CPU meter Cloudflare.

## Restricciones
Coste 0 € literal, no tarjeta/trials/créditos/upgrade. No despliegues ni cuentas. No consumir APIs reales sin permiso expreso. No subir secretos, OHLCV, artículos completos ni ledger privado. No elegir modelo IA todavía. GitHub Actions no es scheduler de producción. Alpaca IEX parcial; Europa sin fuente aprobada. Mantener UI simple y determinista; IA interpreta noticias, no establece precios.

## Siguiente trabajo
1. Verificar de nuevo el HEAD, branch y comparación con main en GitHub.
2. Wrangler dev local and D1 migration are verified; API and health return 401 without Access. Repeat only if code changes.
3. Corregir todo fallo encontrado y ejecutar `node --test` y `git diff --check`.
4. Inspeccionar API/Access, CORS, límites de cuota y fallo seguro; añadir pruebas mock, no pruebas proveedor.
5. Documentar explícitamente que sólo una medición en cuenta Free confirmada manualmente puede validar los 10 ms del entorno real. No desplegar ni pedir credenciales.
6. Revisar diff y publicar cambios sólo en la rama obligatoria si la sesión sigue autorizada; volver a confirmar HEAD/comparación y entregar prompt de relevo actualizado.

Criterio: slice local/emulado reproducible, tests verdes, prototipo visual conservado, documentación actualizada y sin cambios en `main`.


Corrección adicional (07-12-2026): se comprobó la referencia actual de Alpaca, cuyo start por defecto limita al inicio del día. El adaptador fija ventana 180 días, end, limit 65 y sort desc, y revierte las barras para el motor cronológico. Sin llamada real; test mock verifica fechas y orden. Referencia: https://docs.alpaca.markets/us/reference/stockbarsingle-1.


## Estado exacto de relevo (07-12-2026)
Los cambios funcionales quedaron en c514679de527860e480f7369b8e9622a0c0ef717 y después se guardó este documento de relevo. Antes de reanudar, consulta GitHub para obtener el HEAD y comparación vigentes; no asumas que siguen iguales. Suite final node --test: 33/33. Wrangler 4.171.0 inicia local con D1, migración verificada; API/health contestan 401 sin JWT. Ninguna cuenta, despliegue, clave o llamada de Alpaca/GDELT/Workers AI.

Pendiente principal: la medición del CPU real de 10 ms requiere cuenta Free manualmente confirmada y autorización expresa. No desplegar ni consumir recursos para resolverla. Revisar también el modelo vigente y los términos antes de habilitar AI.
