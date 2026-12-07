# Revisión local/emulada y relevo — 07-12-2026

## Estado verificado en GitHub

- Repositorio: https://github.com/anonymit-project/market-radar
- Rama: `research/explorer-design-2026-11-24` (existe en remoto).
- Comparación GitHub rama contra `main`: `ahead_by=233`, `behind_by=0`, estado `ahead`.
- El último HEAD recordado en la sesión previa era `9853f9fbc93ae92dbd2f6c3ef82a979f072efe6a`. La herramienta de comparación confirma el mismo conteo de divergencia que el estado comunicado; no expone en su respuesta el SHA actual de la rama.
- `main` permanece en `dcc92fa186d4979fc7ca40a7e23be6607b28f469`.
- Este entorno contiene sólo el contexto del proyecto y no un checkout Git: no hay `.git`, ni documentos/código en `sources/`. La inspección se hizo leyendo archivos directamente desde la rama GitHub; no se ejecutaron Node, Wrangler ni pruebas en este entorno. No se editaron archivos sincronizados locales.

## Revisión de seguridad observada

### Acceso y CORS

- `cloud/access.mjs` falla cerrado cuando faltan issuer/audience, token o claves; limita el tamaño del JWT, verifica issuer, audience, expiración, nbf, firma RS256/ES256 y obtiene JWKS del issuer configurado. La caché JWKS dura cinco minutos; fallo de red/validación deniega acceso.
- `cloud/api.mjs` autentica todos los métodos no-OPTIONS antes de atender rutas, incluidos health y 404. El preflight sólo permite el origen exacto `UI_ORIGIN`; no habilita CORS para otros orígenes. GET autenticado desde el origen configurado recibe cabeceras CORS.
- Debe confirmarse en la configuración operativa que Access protege tanto páginas de producción como previews y que sus JWT llegan al Worker. La configuración aún no está desplegada ni verificada en una cuenta.
- Pruebas existentes visibles cubren 401 anónimo, preflight de origen permitido/denegado y falta de issuer/audience. No se pudo repetir la suite en este entorno.

### Persistencia derivada

- La migración D1 declara ledger de señales y evaluaciones de noticias derivadas; no incluye tablas OHLCV ni texto de artículos.
- `saveSignal` persiste sólo precio observado, estado, niveles, fuente/feed y versiones; las evaluaciones guardan dominio, fecha del evento, categorías, confianza y tipo de fuente. No se encontró escritura de barras ni artículos completos en esos módulos.
- La API devuelve snapshots mínimos y arrays de histórico vacíos; fija `cache-control: no-store`. No serializa datos crudos de mercado.
- Hallazgo: el upsert de señal y las inserciones de evaluaciones son operaciones separadas, no una transacción explícita. Si falla una inserción intermedia, la señal puede quedar guardada sin todas sus evaluaciones. La política de cuotas puede permitir este estado parcial.

### Fallos y cuotas agotadas

- Fallo/no disponibilidad del proveedor de mercado se convierte en ABSTAIN e intenta persistirse. Si se agota cuota de Alpaca, se sigue la misma ruta de error cerrado.
- Fallo de GDELT/IA se degrada a noticia no disponible y mantiene sólo ESPERAR/ABSTENERSE.
- Si D1 rechaza la escritura por cuota/indisponibilidad, `runScan` puede lanzar; `scheduled` captura el rechazo y lo silencia. No queda una abstención registrada ni diagnóstico persistente. El fallo no produce una señal falsa, pero el ledger deja de reflejar esa ejecución.
- La API devuelve 503 cuando la consulta de D1 falla o no hay binding. `/api/health` sólo devuelve `ok` autenticado y no prueba D1: es un indicador de proceso, no de salud de persistencia.
- El trigger procesa un símbolo por evento Cron y tiene cinco horarios separados. No ejecutar el Cron contra proveedores en esta fase.

## Decisión / pendientes

1. Mantener el requisito de coste absoluto 0 € y la rama de investigación; no desplegar ni crear recursos.
2. Mantener IA desactivada hasta verificar vigencia del modelo, licencia, cuota y ausencia de facturación.
3. No medir el límite real de CPU de 10 ms hasta confirmación manual de alta Free sin tarjeta y autorización expresa.
4. Próximo cambio de código, cuando haya checkout disponible: añadir tests con mocks para fallo de escritura D1/cuota y respuesta de health con DB no disponible; decidir si health debe indicar explícitamente dependencia no comprobada o probar D1 con consulta mínima.
5. Evaluar transacción/batch D1 para señal más evaluaciones, y un mecanismo de observabilidad de fallo Cron que no revele secretos/datos crudos ni consuma servicios adicionales.
6. Repetir `node --test` y la emulación Wrangler/D1 local sólo con mocks y sin Cron; no se repitieron aquí por falta de checkout.
7. No seleccionar modelo IA ni habilitar llamadas reales sin revisión actualizada y autorización explícita.

## Prompt de relevo

Continúa Market Radar / Radar inversión en https://github.com/anonymit-project/market-radar, rama obligatoria `research/explorer-design-2026-11-24`. Antes de actuar, vuelve a verificar en GitHub el HEAD y la comparación con `main`; el conteo anotado aquí es 233 ahead, 0 behind, pero puede haber cambiado. Lee primero README.md, docs/WORKFLOW.md, docs/DATA_SOURCES.md, docs/DECISIONS.md, docs/NEXT_STEPS.md, docs/ARCHITECTURE.md, docs/CLOUD_FREE_ARCHITECTURE_REVIEW_2026-12-05.md y este informe.

El entorno de esta sesión no tenía checkout Git ni contenidos bajo sources/, por lo que la revisión fue remota y no se pudieron ejecutar pruebas. Hallazgos: Access valida issuer/audience/exp/nbf y firma, CORS usa origen exacto y D1/API falla cerrado; la persistencia es derivada. Una escritura D1 fallida durante Cron se silencia y puede dejar una ejecución sin registro; señal y evaluaciones no usan transacción explícita; health sólo prueba que el Worker responde, no D1.

Continúa las pruebas locales/emuladas sólo con mocks; no ejecutes Cron contra proveedores. Revisa Access en producción/previews cuando exista un entorno autorizado. Mantén coste absoluto 0 €, no despliegues, no crees cuentas o recursos, no añadas tarjeta, no uses trials convertibles/créditos prepago, no contactes proveedores ni consumas cuotas sin autorización expresa. No subas secretos, OHLCV crudo, artículos completos ni ledger privado. GitHub Actions no es scheduler del radar; Alpaca IEX es parcial para USA y Europa no tiene fuente aprobada. El slice sólo puede producir ESPERAR/ABSTENERSE; las señales no son fiables.

Deja pendiente la medición real del límite CPU de 10 ms hasta que el usuario confirme manualmente alta Free sin tarjeta y autorice expresamente esa prueba. No selecciones modelo IA hasta comprobar vigencia, licencia, cuota y ausencia de facturación. Actualiza documentación/decisiones en esta rama; no toques main ni hagas merge. Al cerrar, vuelve a consultar GitHub y deja un nuevo prompt de relevo con estado verificable.
