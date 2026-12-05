# Revisión de arquitectura cloud gratuita — 05-12-2026

## Resultado ejecutivo

**Candidato recomendado para una prueba de viabilidad:** Cloudflare Pages + Workers + Cron Triggers + D1 + Workers AI + Cloudflare Access, con Telegram Bot API para notificaciones.

**Estado:** arquitectura candidata, todavía NO aprobada para producción. No se han creado cuentas, recursos, credenciales ni desplegado nada. La investigación se ha limitado a documentación pública oficial. No se han consumido cuotas de APIs de mercado ni de IA.

El requisito de coste absoluto 0 € se interpreta literalmente: sin tarjeta, sin activar Workers Paid, sin créditos prepago, sin pruebas convertibles y sin cargos por exceso. En los planes gratuitos examinados, los límites relevantes de Workers, D1 y Workers AI bloquean operaciones al agotarse; no se debe cambiar a un plan facturable para resolver esos errores.

## Arquitectura candidata

```text
Cloudflare Pages (interfaz estática)
        |
        +-- Cloudflare Access (solo el usuario)
        |
        +-- Cloudflare Worker (API privada)
                 |
                 +-- Cron Trigger (escaneo EOD)
                 +-- Alpaca IEX / fuentes públicas
                 +-- GDELT + SEC EDGAR
                 +-- Workers AI (clasificación de eventos)
                 +-- reglas deterministas
                 +-- D1 (señales e histórico derivados)
                 +-- Telegram Bot API (alertas)
```

La interfaz no debe llamar directamente a proveedores ni contener secretos. El Worker será la única capa con acceso a credenciales y proveedores. El Cron Trigger ejecutará el escaneo sin depender del ordenador del usuario.

### Componentes y límites publicados

| Componente | Capacidad gratuita publicada | Evaluación |
|---|---|---|
| Workers | 100.000 solicitudes/día, 5 Cron Triggers por cuenta, 128 MB, 10 ms CPU por solicitud y por Cron | Suficiente en volumen de peticiones; 10 ms CPU es el principal riesgo técnico. Las esperas de red no cuentan como CPU. |
| D1 | 500 MB por base de datos, 5 GB por cuenta, 5 millones de filas leídas/día y 100.000 escritas/día; 7 días de Time Travel | Más que suficiente para un ledger individual pequeño. Al exceder cuotas diarias las consultas fallan hasta el reinicio UTC. |
| Workers AI | 10.000 Neurons/día en Workers Free; al superar el límite las inferencias fallan. Algunos modelos exigen método de pago | Puede bastar para analizar titulares de un universo pequeño, pero debe medirse con el modelo vigente. No activar modelos que exijan facturación. |
| Pages | 500 builds/mes, un build concurrente, 20.000 ficheros por sitio | Suficiente para el prototipo estático. |
| Cloudflare Access | Plan Zero Trust Free: 0 USD, indicado para menos de 50 usuarios | Encaja con un único usuario. Hay que proteger tanto el dominio pages.dev como las vistas previas. |
| Telegram Bot API | Envío gratuito con límites antiabuso; en un chat evitar superar un mensaje por segundo | Suficiente para alertas puntuales a un único chat. |

### Riesgos técnicos y condiciones

1. **CPU de Workers Free: 10 ms por Cron.** Cloudflare publica que tareas que procesan payloads grandes o autenticación pueden consumir 10–20 ms. El motor debe ser ligero, evitar dependencias pesadas y medirse con un piloto. Si supera el límite de forma consistente, no se puede solucionar pasando a Paid; habrá que dividir el trabajo o reducir universo/frecuencia.
2. **Cron UTC.** El horario de ejecución se configura en UTC. El escaneo diario debe programarse después del cierre de los mercados que se quieran cubrir y tolerar retrasos/reintentos idempotentes.
3. **D1.** Guardar sólo señales, niveles, versiones, fuentes/metadatos permitidos y resultados derivados. No persistir barras OHLCV ni texto completo de noticias. Indexar consultas y limitar lecturas/escrituras.
4. **IA.** Workers AI declara retención cero para inferencias estándar sin funciones stateful y que no usa Customer Content para entrenar modelos. No activar logging/caching de prompts ni escribirlos en logs o almacenamiento.
5. **Modelos obsoletos.** Las fichas de `@cf/meta/llama-3.2-1b-instruct` y `@cf/meta/llama-3.2-3b-instruct` muestran obsolescencia desde 20-11-2026. No seleccionar esos IDs. Elegir un modelo vigente después de comprobar disponibilidad, licencia, cuota y calidad real en español/inglés.
6. **Privacidad del dashboard.** Pages es público por defecto. Debe activarse Cloudflare Access para `*.pages.dev` y proteger también los deployments preview; no basta con ocultar la URL. El Worker API debe validar la identidad/token de Access y no aceptar llamadas anónimas.
7. **Alta y facturación.** La documentación consultada no demuestra por sí sola que todos los pasos de alta y habilitación de Workers AI puedan completarse sin introducir tarjeta. Es una condición previa manual del usuario. No introducir método de pago ni habilitar plan Paid. Si el alta gratuita exige tarjeta, descartar ese componente.
8. **Disponibilidad.** Los planes gratuitos no ofrecen aquí una garantía contractual de ejecución o disponibilidad adecuada para trading. El producto debe tolerar ejecuciones omitidas, datos stale y abstención; no es un sistema de ejecución de órdenes.

## Por qué no usar GitHub Actions como scheduler de producción

- Los eventos `schedule` se ejecutan sobre el último commit de la rama predeterminada, no sobre esta rama de desarrollo.
- Los flujos programados pueden retrasarse en periodos de carga y algunas ejecuciones pueden perderse.
- En repositorios públicos, GitHub desactiva automáticamente los schedules tras 60 días sin actividad.
- Los repositorios privados tienen cuotas incluidas y uso adicional facturable según el plan/configuración.

Por tanto, GitHub Actions puede seguir siendo útil para CI/test de código, pero no será la pieza que ejecute el radar en producción. No se debe cambiar la rama predeterminada ni tocar `main` para resolverlo.

## Fuentes de datos: situación separada del hosting

### USA

Alpaca Basic publica coste 0 USD y acceso a acciones/ETF USA mediante IEX, con 200 llamadas históricas por minuto y limitación de los últimos 15 minutos de histórico. IEX es un feed parcial y no representa el volumen consolidado de todos los mercados. Es válido como candidato de piloto individual, no como base para afirmar que se observa el mercado completo.

Los términos de Alpaca restringen el uso de servicios/contenidos a fines personales y no comerciales, y regulan de forma específica las aplicaciones que ponen datos a disposición de otras personas. El diseño debe seguir siendo estrictamente privado y de un solo usuario; cualquier ampliación a terceros requeriría nueva revisión.

### Europa

No hay una fuente europea aprobada en la investigación previa. No prometer cobertura europea hasta validar una fuente gratuita, automatizable y con derechos suficientes para el uso y retención previstos.

### Noticias y filings

GDELT y SEC EDGAR siguen como candidatos públicos para descubrir titulares y filings. Mantener el tratamiento mínimo: metadatos/enlaces y extractos estrictamente necesarios en memoria; no almacenar cuerpos completos. Revisar los límites y políticas vigentes antes de integrar en cloud.

## Diseño de seguridad y datos

- Cloudflare Access protege Pages y las vistas previas.
- Worker API valida JWT de Access en cada endpoint privado.
- Cron no expone un endpoint público de ejecución manual sin autenticación; si se necesita trigger manual, usar un secreto de alta entropía almacenado como secret del Worker.
- Claves Alpaca y token Telegram sólo como secrets del Worker; nunca en el frontend, repo, logs o prompt.
- D1 almacena únicamente el ledger derivado: señal, máximo de entrada, objetivo/stop, timestamp, versión del motor, fuentes y métricas de evaluación.
- No guardar OHLCV, documentos SEC completos, artículos, prompts o respuestas completas del LLM.
- Desactivar logs de cuerpos/payloads y cualquier logging/caching de Workers AI que persista Customer Content.
- Idempotencia por fecha de sesión/símbolo y clave de señal; reintentos sin duplicar registros ni alertas.
- Si faltan datos, el proveedor falla, el dato está stale o la IA no responde/valida, el estado debe ser ESPERAR/ABSTENERSE.

## Decisiones propuestas

1. Adoptar Cloudflare como **arquitectura candidata** para la prueba técnica, no como proveedor aprobado hasta completar el alta gratuita sin tarjeta y las pruebas.
2. Mantener Pages estático, un Worker para API/Cron, D1 para ledger y Workers AI como interfaz de inferencia desacoplada.
3. No usar GitHub Actions para la ejecución diaria del producto.
4. Telegram queda como canal opcional, pendiente de creación del bot por el usuario.
5. Mantener Alpaca IEX sólo para el piloto USA y no inferir cobertura europea.
6. No fijar todavía un modelo de IA concreto: los Llama 3.2 1B/3B examinados aparecen obsoletos.
7. No crear cuentas, desplegar recursos ni pedir credenciales en esta fase.

## Próximos pasos ordenados

1. El usuario confirma si puede crear manualmente una cuenta Cloudflare Free sin tarjeta y habilitar Workers/Workers AI sin activar billing. No compartir credenciales.
2. Comprobar catálogo actual de Workers AI y seleccionar un modelo no obsoleto que no requiera método de pago.
3. Construir un vertical slice local/emulado de Worker: una acción, un ciclo EOD, una clasificación de noticia, un registro D1 y un resultado de UI; sin llamar proveedores reales ni consumir cuotas.
4. Medir CPU y neuronas con pruebas controladas. Sólo después de autorización explícita, probar una integración real con una petición de mercado y una de IA.
5. Proteger Pages con Access antes de publicar cualquier despliegue. Verificar que production, preview y API no son accesibles anónimamente.
6. Migrar el ledger y el contrato API sin persistir OHLCV ni datos crudos.
7. Probar Telegram sólo después de validar la señal y la privacidad.
8. Si cualquier componente exige tarjeta, pago o términos no aceptables, sustituirlo o declarar que el objetivo 0 € no es viable; no introducir costes ocultos.

## Documentación oficial consultada (05-12-2026)

- Workers limits: https://developers.cloudflare.com/workers/platform/limits/
- Workers Cron Triggers: https://developers.cloudflare.com/workers/configuration/cron-triggers/
- D1 limits: https://developers.cloudflare.com/d1/platform/limits/
- D1 pricing: https://developers.cloudflare.com/d1/platform/pricing/
- D1 free-tier enforcement: https://developers.cloudflare.com/changelog/post/2026-09-01-d1-free-tier-limit-enforcement/
- Workers AI pricing: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Workers AI data usage: https://developers.cloudflare.com/workers-ai/platform/data-usage/
- Workers AI model catalog: https://developers.cloudflare.com/workers-ai/models/
- Pages limits: https://developers.cloudflare.com/pages/platform/limits/
- Pages known issues / Access on pages.dev: https://developers.cloudflare.com/pages/platform/known-issues/
- Cloudflare Access pricing: https://www.cloudflare.com/zero-trust/products/access/
- GitHub Actions billing: https://docs.github.com/en/actions/concepts/billing-and-usage
- GitHub Actions schedules: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- GitHub Actions scheduled workflow events: https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- Telegram Bots FAQ: https://core.telegram.org/bots/faq
- Alpaca market data plans: https://docs.alpaca.markets/us/docs/about-market-data-api
- Alpaca terms: https://files.alpaca.markets/disclosures/library/TermsAndConditions.pdf

