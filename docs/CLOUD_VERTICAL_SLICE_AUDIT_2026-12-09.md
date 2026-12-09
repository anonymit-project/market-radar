# Auditoría del vertical slice Cloudflare — 09-12-2026

## Estado remoto verificado al iniciar

- Rama: `research/explorer-design-2026-11-24`.
- HEAD: `882c1dbcd734d773a8406237c37c505552367c33`.
- `main`: `dcc92fa186d4979fc7ca40a7e23be6607b28f469`.
- Comparación GitHub: 248 commits ahead, 0 behind.
- El HEAD indicado en el relevo anterior (`fc77d3c4...`) ya no es el HEAD remoto actual.
- La rama contiene ya el primer vertical slice en `cloud/`; no se ha duplicado su implementación.

## Alcance revisado

Leídos README, WORKFLOW, DATA_SOURCES, DECISIONS, NEXT_STEPS, ARCHITECTURE, CLOUD_FREE_ARCHITECTURE_REVIEW y los módulos Cloudflare, migración D1, configuración Wrangler, pruebas y revisiones locales del 07-12.

## Implementación existente

- `cloud/worker.mjs`: Worker API y handler Cron desacoplados. Cinco expresiones Cron, una por símbolo del piloto USA: NVDA, MSFT, META, AMZN y CNI.
- `cloud/api.mjs`: GET privado para `/api/radar`, CORS limitado al origen configurado y respuestas sin caché.
- `cloud/access.mjs`: validación JWT de Cloudflare Access con issuer, audience, expiración, nbf y firma RS256/ES256; JWKS cacheado cinco minutos; fallo cerrado.
- `cloud/adapters/`: Alpaca IEX, GDELT y Workers AI detrás de adaptadores sustituibles. No hay modelo elegido y el binding AI no se configura en Wrangler local.
- `cloud/scan.mjs`: valida barras y ejecuta el motor determinista; por diseño bloquea COMPRAR/VENDER y sólo guarda ESPERAR/ABSTENERSE mientras no haya validación suficiente.
- `cloud/persistence/ledger.mjs` y `cloud/migrations/0001_signal_ledger.sql`: D1 batch transaccional para señal y evaluaciones de titulares; no persiste OHLCV, cuerpo de noticias, prompts ni credenciales.
- `prototype/app.js`: admite `MARKET_RADAR_API_URL`; el frontend puede conectarse a la API sin incorporar claves.
- `wrangler.toml`: cinco Cron Triggers, D1 y variables vacías; sin binding AI ni endpoint remoto habilitado para desarrollo local.

## Hallazgos y riesgos pendientes

1. **10 ms CPU no demostrado.** El test local mide únicamente el cálculo síncrono en Node. No representa el CPU meter de Workers Free ni incluye el runtime real. No se puede afirmar que el Cron quepa en 10 ms hasta medirlo en una cuenta Free autorizada.
2. **Contrato UI incompleto.** La API devuelve indicadores como `null`, frescura desconocida e histórico vacío. El frontend actualiza la etiqueta de calidad de activos como `OK` de forma fija. Además, su formateador monetario debe tratar explícitamente `null`/valores no finitos para no representarlos como 0,00. Corregir antes de presentar el dashboard cloud como funcional.
3. **ABSTENERSE vs ESPERAR.** La UI actual agrupa cualquier estado que no sea buy/avoid/sell como ESPERAR. Debe distinguir datos inválidos/ABSTENERSE de una espera con datos válidos, aunque ambas impliquen no actuar.
4. **Histórico D1 parcial.** El esquema conserva señales y clasificación de noticias, pero no evaluaciones forward ni eventos de cierre/invalidación. La API devuelve `history` vacío. Diseñar una migración derivada para evaluaciones sólo cuando se defina el contrato; nunca guardar barras para reconstruirlas.
5. **Alertas Telegram no implementadas.** Sigue siendo una pieza futura, opcional y condicionada a revisar bot, privacidad, cuota y ausencia de facturación. No hay envío ni secretos configurados.
6. **Cron y cuotas.** Los cinco triggers consumen el máximo publicado por cuenta. Cualquier trigger adicional, reintento o trabajo separado exige consolidar/repartir cuidadosamente el calendario. Los fallos D1 deben permanecer observables sin registrar payloads.
7. **Datos y señales.** Alpaca IEX sigue siendo parcial. Europa continúa sin fuente aprobada. El motor y el clasificador no están validados; las señales experimentales no son recomendaciones fiables.
8. **Access operativo no probado.** El código valida JWT, pero no se ha verificado configuración de Access en Pages production, previews y dominio/API porque no hay cuenta ni despliegue autorizado.

## Seguridad de coste y datos

- No se ha desplegado, creado cuenta/recurso, introducido tarjeta ni habilitado facturación.
- No se han llamado Alpaca, GDELT ni Workers AI; no se han consumido cuotas.
- No se ha fijado un modelo IA.
- No se han incorporado credenciales, barras OHLCV, artículos completos ni ledger privado.
- GitHub Actions no ejecutará el radar.

## Pruebas y limitaciones de esta revisión

No se pudo ejecutar `node --test`, Wrangler ni `git diff --check` en esta sesión: el entorno disponible permite leer y actualizar la rama remota, pero no contiene un checkout Git del repositorio. La documentación anterior registra 33/33 tests y una emulación local Wrangler/D1 completada el 07-12; esos resultados son históricos y no se han repetido aquí. No se presentan como verificación nueva.

## Siguiente trabajo recomendado

1. Obtener un checkout actualizado de la rama y verificar SHA antes de modificar código.
2. Ejecutar `node --test` y `git diff --check`; repetir Wrangler local y migración D1 local sin ejecutar Cron ni bindings remotos.
3. Corregir el contrato de UI: precio no disponible como guion, calidad real, y ABSTENERSE distinto de ESPERAR.
4. Diseñar y probar la evaluación forward derivada en D1 y el histórico API, sin persistir OHLCV.
5. Revisar idempotencia de alertas y recuperación de Cron/D1 antes de implementar Telegram.
6. Reducir CPU innecesario y añadir pruebas de presupuesto con datos sintéticos; dejar claro que sólo el medidor Cloudflare confirma los 10 ms.
7. Mantener Workers AI desactivado hasta verificar modelo vigente, licencia, cuota y ausencia de facturación.
8. No desplegar ni consumir servicios externos. La confirmación manual de alta Free sin tarjeta y una autorización expresa son prerrequisitos para cualquier prueba real.

## Criterio de aceptación

Vertical slice local reproducible con tests verdes, API y UI con contrato correcto, migración D1 derivada, Access validado por mocks y sin llamadas externas. La arquitectura sólo pasa a candidata desplegable cuando el usuario confirme manualmente el alta Free sin tarjeta; producción seguirá bloqueada hasta medir cuotas/CPU y validar fuentes, privacidad y modelo.
