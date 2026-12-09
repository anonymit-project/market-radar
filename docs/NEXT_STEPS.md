# Next Steps — ejecución funcional

## Objetivo de producto confirmado

Una interfaz muy sencilla, sin scores ni explicaciones técnicas en primer plano:
- **COMPRAR:** mostrar el precio máximo de entrada.
- **MANTENER / ESPERAR:** no actuar.
- **VENDER:** mostrar el precio objetivo de salida de una señal previa.
- Si faltan datos o la evidencia es contradictoria, no emitir señal.

La IA interpretará noticias/resultados y aportará contexto, pero los precios y niveles los calculará el motor determinista. No usar IA para inventar precios ni para convertir titulares ambiguos en órdenes. Coste total obligatorio: 0 €.

## Estado actual — 04-12-2026

- [x] Prototipo visual conservado como base.
- [x] Integración Alpaca IEX EOD.
- [x] Escaneo piloto multi-símbolo: NVDA, MSFT, META, AMZN y CNI (Canadian National Railway, ticker USA).
- [x] Una petición multi-símbolo por escaneo; no paginar automáticamente.
- [x] Motor técnico experimental `technical-v0.1`.
- [x] Ledger local en `data/radar-history.json`, ignorado por Git; conserva señales, niveles y retornos porcentuales, no barras OHLCV.
- [x] Cierre de señal simulado al tocar objetivo/stop o invalidarse la condición técnica. Si una vela diaria toca objetivo y stop, se asume primero el stop.
- [x] Evaluación forward a 1/5/10/30/90 observaciones posteriores.
- [x] La interfaz deja de presentar oportunidades e histórico ficticios.
- [x] Tests unitarios para motor, ledger, GDELT, Ollama y SEC añadidos.

### Limitaciones actuales que no deben ocultarse

- La estrategia aún no está validada con backtesting fuera de muestra.
- Los retornos forward se miden desde el cierre observado al emitir la señal; no equivalen a rentabilidad ejecutable ni garantizan que una orden limitada se hubiera llenado.
- El histórico avanza sólo cuando el servidor consulta y observa una nueva sesión. Si el ordenador está apagado o el proceso se detiene, se pierden observaciones de esos días.
- Alpaca IEX es un feed parcial, no el volumen consolidado.
- La capa GDELT/SEC/Ollama está integrada en código, pero no se ha ejecutado localmente ni validado semánticamente. GDELT aporta titulares; SEC aporta un extracto inicial limitado del filing. No equivale a una revisión completa de documentos.
- No hay benchmark, alertas Telegram/email ni ejecución en la nube.
- El motor actual es técnico; no presentar sus señales como fiables hasta completar validación y análisis de eventos.

## Próximos hitos

### 1. Verificación de la integración
- [x] Auditoría y ejecución aislada de 22 tests unitarios: 22/22 pasan con Node 22 usando los módulos y tests recuperados de esta rama.
- [ ] Repetir `node --test` en el checkout local para verificar el árbol completo.
- [ ] Arrancar el servidor y comprobar que el endpoint `/api/radar` devuelve datos de los cinco símbolos.
- [ ] Revisar el ledger generado localmente, sin subirlo al repositorio.
- [ ] Confirmar los términos aplicables de Alpaca para automatización y conservación de derivados.
- [ ] Probar GDELT y Ollama desde el ordenador local, sin compartir claves ni datos.
- [ ] Probar el endpoint `/api/radar` completo con el modelo local y revisar el comportamiento de las cinco acciones.

### 2. Inteligencia de noticias con IA local gratuita
- [x] Fuente de descubrimiento inicial: GDELT DOC 2.0, una consulta combinada por escaneo, máximo 50 resultados, ventana 7 días y sin reintentos ante 429.
- [x] Fuente primaria SEC EDGAR opcional: submissions API + documento principal de un filing reciente por emisor, con User-Agent identificable, ritmo limitado y extracto temporal en memoria.
- [x] Integración Ollama local mediante JSON Schema y validación adicional en código; modelo por defecto `qwen2.5:3b`, sin descarga automática.
- [x] Extraer símbolo, resumen, sentimiento, tipo de catalizador, materialidad, horizonte, confianza, fecha del hecho si aparece explícita, rumores, necesidad de confirmación primaria y riesgos.
- [x] Deduplicación por URL, filtrado temporal y clasificación de dominios primarios potenciales.
- [x] Las noticias positivas nunca activan compra; BUY exige evidencia primaria del mismo emisor (confianza ≥0,65, sin rumor ni confirmación pendiente). Riesgo negativo alto ≥0,8 invalida señal activa; negativo alto con confianza menor bloquea nuevas compras.
- [x] Si GDELT/Ollama falla o no hay noticias asociadas al activo, las compras técnicas quedan degradadas a ESPERAR.
- [ ] Configurar `SEC_USER_AGENT` local con identificador y correo propio; sin ello SEC se omite.
- [ ] Instalar Ollama y descargar el modelo en el ordenador del usuario; comprobar rendimiento real y calidad en español/inglés.
- [ ] Mejorar la extracción de filings: ahora se procesa sólo un extracto inicial de hasta 3.000 caracteres del documento principal; no equivale a analizar el filing completo.

### 3. Motor combinado y validación
- [ ] Versionar la estrategia combinada técnico + eventos.
- [ ] Construir backtest sin look-ahead, con ajustes corporativos, benchmark y costes.
- [ ] Distinguir backtest, seguimiento prospectivo y paper trading.
- [ ] Medir acierto de objetivos, stops, rentabilidad, drawdown, benchmark y número de señales.
- [ ] No llamar «fiable» al sistema sin muestra suficiente y resultados fuera de muestra.

### 4. Automatización y notificaciones
- [ ] Mantener escaneo diario gratuito sin depender de que el PC esté encendido, sólo si se encuentra un servicio realmente gratuito y sin riesgo de facturación.
- [ ] Telegram/email únicamente al titular y sólo si coste y términos son cero.
- [ ] Evitar duplicados: notificar sólo cambios reales de estado y nuevas señales.

## Restricciones

- No modificar `main`, no hacer merge y trabajar sólo en `research/explorer-design-2026-11-24`.
- No contratar, añadir tarjetas, activar trials, crear cuentas por el usuario ni consumir cuotas de pago.
- No subir `.env.local`, credenciales ni `data/radar-history.json`.
- No almacenar OHLCV crudo.
- No publicar datos o señales.
- No ejecutar operaciones.
- No volver a abrir investigación europea amplia salvo que desbloquee una integración concreta.

## Criterio de finalización

El producto estará listo para seguimiento prospectivo cuando el escaneo diario, el ledger, la interpretación de noticias, la decisión combinada y la evaluación estén integrados y probados. La validez de la estrategia se decidirá con resultados observados, no por superar tests de software.


## Hito prioritario nuevo: arquitectura cloud 0 € (05-12-2026)

### Objetivo

Sustituir el servidor local/Ollama por una arquitectura cloud que funcione con el PC apagado y cuyo coste sea siempre 0 €.

### Estado

- [x] Evaluación documental inicial de Cloudflare Pages, Workers/Cron, D1, Workers AI y Access.
- [x] Evaluación de GitHub Actions como scheduler: descartado para producción por depender de la rama predeterminada, retrasos y cuotas/facturación.
- [x] Evaluación inicial de Telegram como canal gratuito de alertas.
- [ ] Confirmar que el alta Cloudflare Free y Workers AI se pueden habilitar sin tarjeta ni método de pago.
- [ ] Elegir un modelo Workers AI vigente; no usar Llama 3.2 1B/3B porque aparecen obsoletos desde 20-11-2026.
- [ ] Medir el límite de 10 ms CPU por Cron con el escaneo real; si no cabe, dividir trabajo o reducir universo.
- [ ] Diseñar D1 sólo para ledger derivado, sin OHLCV crudo ni noticias completas.
- [ ] Implementar Access en Pages production, previews y Worker API antes de publicar datos.
- [ ] Construir un vertical slice sin llamadas reales a proveedores ni consumo de cuotas.
- [ ] Tras autorización explícita, hacer una prueba real acotada y comprobar consumo/costes.
- [ ] Migrar el prototipo y ledger sólo cuando los límites anteriores estén resueltos.

No activar Workers Paid, añadir tarjeta, comprar créditos ni superar límites gratuitos. La arquitectura sigue siendo candidata, no producción. Ver `docs/CLOUD_FREE_ARCHITECTURE_REVIEW_2026-12-05.md`.


### Vertical slice Worker (06-12-2026)
- [x] Worker modular, API, Access JWT, adaptadores, migración D1 y conexión configurable del prototipo.
- [x] Tests Node con mocks: 33/33 pasan; benchmark local síncrono <10 ms orientativo, no equivale al CPU medido por Cloudflare.
- [x] Wrangler local arranca con D1 local; migración 0001 aplicada en emulación y GET /api/radar rechaza solicitudes anónimas (401). Sin proveedor externo.
- [ ] Medir CPU Free real sólo tras confirmación manual de alta sin tarjeta y autorización; nunca desplegar antes.
- [ ] Revisar modelo vigente/licencia/cuota/cero facturación; IA desactivada hasta entonces.

- [x] Retirado el binding AI del modo local para impedir llamadas remotas accidentales de Wrangler; conservar AI_MODEL vacío.

- [x] Adaptador Alpaca solicita explícitamente intervalo histórico acotado y normaliza orden; test mock asegura start/end y barras recientes.


### Pendientes de resiliencia cloud — actualización 07-12-2026
- [ ] En checkout local, cubrir con mocks el fallo de escritura D1 durante Cron y confirmar que queda observable sin filtrar secretos, titulares completos ni payloads financieros.
- [ ] Evaluar escritura atómica/batch D1 para señal y evaluaciones; especificar recuperación ante escritura parcial.
- [ ] Aclarar contrato de health: renombrar o documentar health del proceso, y probar con mock el caso de D1 no disponible; no afirmar salud integral si sólo responde el Worker.
- [ ] Repetir pruebas Node y emulación local D1/Wrangler sólo con mocks; no ejecutar Cron ni adaptadores hacia proveedores.
- [ ] Revisar Access en producción y previews sólo en entorno autorizado.
- [ ] Mantener pendiente la medición real de CPU 10 ms hasta confirmación manual de alta Free sin tarjeta y autorización explícita. No fijar IA sin verificación de vigencia, licencia, cuota y cero facturación.


### Resiliencia cloud — código y tests añadidos 07-12-2026
- [x] Agrupar el upsert de señal y evaluaciones en un único `DB.batch()` para escritura transaccional.
- [x] El fallo del scan en Cron deja un diagnóstico fijo con símbolo/cron, sin serializar el error.
- [x] Health informa `database: not_checked` sin afirmar que D1 está sano ni consultarlo.
- [x] Añadir cobertura mock para esos tres comportamientos.
- [ ] Ejecutar la suite Node local y la emulación D1/Wrangler sólo con mocks cuando haya checkout. No ejecutar el Cron ni adaptadores hacia proveedores.


### Auditoría de continuidad — 09-12-2026
- [x] Revisado el Worker cloud ya existente, API, Access, adaptadores, D1, Wrangler y suite de mocks.
- [x] Documentados los riesgos pendientes en `docs/CLOUD_VERTICAL_SLICE_AUDIT_2026-12-09.md`.
- [ ] En checkout actualizado: repetir `node --test`, `git diff --check` y emulación local Wrangler/D1 sin Cron ni bindings remotos.
- [ ] Corregir UI: no representar null como 0,00; mostrar calidad real; distinguir ABSTENERSE de ESPERAR.
- [ ] Diseñar histórico forward derivado en D1/API sin guardar OHLCV.
- [ ] Revisar idempotencia y observabilidad de Cron/D1 antes de Telegram.
- [ ] Medir CPU real sólo en Workers Free tras confirmación manual de alta sin tarjeta y autorización expresa.

No se repitieron tests ni Wrangler en la revisión remota del 09-12: el entorno no contiene checkout Git. Los 33/33 tests y emulación registrados el 07-12 son resultados históricos, no una nueva ejecución.
