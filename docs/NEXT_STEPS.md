# Next Steps — plan de ejecución funcional

## Dirección vigente

Market Radar deja de estar en una fase de investigación documental como actividad principal. El objetivo es construir una primera versión utilizable sobre el prototipo visual existente, conectada a datos reales obtenidos exclusivamente mediante fuentes, servicios y APIs gratuitos.

**Regla económica:** coste total obligatorio de 0 €. No activar pruebas de pago, planes de pago, servicios con consumo facturable, cuotas de pago ni infraestructura que pueda generar cargos. Si un servicio gratuito exige tarjeta o puede facturar automáticamente, queda fuera hasta demostrar que se puede usar sin riesgo de cobro. No crear cuentas en nombre del usuario ni contactar proveedores.

**Regla de datos:** gratuidad no equivale a permiso. Antes de automatizar, almacenar o enviar datos a un LLM, comprobar los términos públicos aplicables. Cuando no haya permiso o la calidad sea insuficiente, excluir esa fuente y mostrar el hueco; nunca simular que existe cobertura.

## Objetivo de la primera versión

Un radar privado para un único usuario que:
- actualice precios EOD reales de un universo inicial reducido y ampliable;
- calcule indicadores y niveles de precio de forma reproducible;
- ingiera noticias/metadatos y comunicados de fuentes públicas;
- use IA gratuita o ejecución local gratuita para extraer hechos, empresas afectadas, catalizadores, horizonte, sesgo, incertidumbre y fuentes;
- combine análisis cuantitativo y eventos en una recomendación explicable de compra, espera o evitar/venta;
- proponga zona de entrada, máximo aceptable, objetivo, invalidación/stop y horizonte, o se abstenga;
- registre cada señal antes de conocer su resultado y evalúe posteriormente aciertos y errores.

El prototipo `prototype/` solicitado por el usuario es la base visual del producto. Ya contiene el primer vertical slice local de NVDA con Alpaca IEX, pendiente de activación por el titular; no se rehace la interfaz. El resto de pantallas y activos continúa siendo demo.

## Orden de ejecución

### Hito 1 — Convertir el prototipo en aplicación funcional mínima
- [ ] Inspeccionar todos los archivos de `prototype/` y mapear pantallas, componentes y datos ficticios.
- [ ] Definir el contrato de datos y el modelo mínimo: instrumentos, precios, noticias/eventos, análisis, señales y evaluaciones.
- [ ] Separar datos de demostración de datos reales; etiquetar claramente proveedor, timestamp, retraso y estado de validación.
- [ ] Implementar persistencia local/estática inicial con una arquitectura que pueda migrar a backend gratuito sin rehacer la interfaz.
- [ ] Mantener el diseño visual y la navegación existentes; evitar rediseños cosméticos.

**Salida:** prototipo navegable que presenta datos reales de al menos un activo y conserva las pantallas principales.

### Hito 2 — Primera fuente real de precios
- [ ] Revalidar candidatos ya investigados: EODHD, Alpaca IEX para USA y fuentes públicas europeas sólo donde el uso automatizado esté permitido.
- [ ] Priorizar una integración EOD gratuita y reproducible para un universo piloto pequeño (3–5 acciones USA); no exigir cobertura paneuropea para arrancar.
- [ ] Confirmar por fuente: cuota gratuita efectiva, endpoint, símbolo, moneda, timestamp, ajustes, histórico y términos de uso privado/automatizado/retención.
- [ ] Ejecutar pruebas pequeñas dentro de la cuota gratuita autorizada; no reintentar ni paginar automáticamente.
- [ ] Implementar adaptador, normalización, control de calidad y caché/persistencia permitida.
- [ ] Ampliar a Europa sólo por mercados/instrumentos donde exista una fuente gratuita legal y técnicamente apta.

**Criterio:** cada valor mostrado debe llevar fuente y frescura; no mezclar IEX con volumen consolidado ni datos de venue con mercado consolidado.

### Hito 3 — Motor cuantitativo básico
- [ ] Calcular indicadores deterministas: retornos, medias, RSI, ATR/volatilidad, tendencia, volumen relativo y niveles técnicos.
- [ ] Definir reglas iniciales transparentes y versionadas; no dejar que el LLM invente indicadores ni precios.
- [ ] Derivar zonas de entrada, precio máximo, objetivo, invalidación y horizonte a partir de reglas explícitas.
- [ ] Incorporar abstención por datos incompletos, retrasados, discrepantes, baja liquidez o relación riesgo/recompensa insuficiente.

### Hito 4 — Inteligencia de noticias con IA gratuita
- [ ] Usar primero GDELT y fuentes primarias públicas (IR, SEC/filings y comunicados regulatorios) cuando sus condiciones lo permitan.
- [ ] Evaluar modelos locales open-source o endpoints realmente gratuitos y sin tarjeta/coste automático.
- [ ] No enviar datos de mercado o textos protegidos a servicios externos sin permiso.
- [ ] Extraer JSON validado: hecho, fecha del hecho/publicación, emisor, activos afectados, relación directa/indirecta, catalizador/riesgo, horizonte, impacto probable, confianza y citas/enlaces.
- [ ] Separar hecho confirmado, interpretación e hipótesis; deduplicar noticias y detectar contenido antiguo.
- [ ] Medir calidad con ejemplos etiquetados; si no hay evidencia suficiente, abstenerse.

### Hito 5 — Señales, histórico y evaluación
- [ ] Crear ledger append-only de señales con snapshot de datos, versiones y evidencia.
- [ ] Evaluar a 1/5/10/30/90 sesiones según horizonte, con benchmark y costes realistas.
- [ ] Registrar señales fallidas y oportunidades perdidas; impedir look-ahead y survivorship bias.
- [ ] Mostrar resultados reales sólo cuando haya muestra suficiente; distinguir paper trading de backtest.

### Hito 6 — Automatización y alertas
- [ ] Sólo después de tener la ejecución local fiable, seleccionar scheduler/hosting/base de datos gratuitos.
- [ ] Verificar límites de GitHub Actions y de cualquier servicio gratuito; no asumir disponibilidad permanente.
- [ ] Incorporar Telegram/email sólo si el canal es gratuito y no requiere consumo facturable.
- [ ] Mantener el sistema útil aunque falle una ejecución o una fuente.

## Fuera de alcance por ahora
- Investigación abierta de nuevos proveedores europeos sin una pregunta concreta que desbloquee desarrollo.
- Intradía, WebSockets y escaneo masivo de miles de activos.
- Modelos LLM de pago, hosting de pago, bases de datos de pago, pruebas gratuitas que pidan tarjeta.
- Broker, ejecución de órdenes, cartera real o recomendaciones personalizadas de asignación.
- Rehacer el prototipo visual desde cero.

## Registro de estado y siguientes acciones

- [x] Prototipo visual existente aceptado como base de partida por el usuario.
- [x] Usuario autoriza avanzar con datos reales y consumo de servicios/APIs únicamente gratuitos.
- [x] Se confirma coste cero como restricción absoluta, no como preferencia.
- [x] Investigación de fuentes europeas queda en pausa salvo desbloqueo concreto.
- [ ] Revisar estructura y comportamiento completo de `prototype/`.
- [ ] Diseñar el primer vertical slice y elegir la primera fuente gratuita con derechos y cuota verificables.
- [ ] Implementar el primer activo real de extremo a extremo.
- [ ] Actualizar este documento al terminar cada hito, no crear informes de investigación sin entregable funcional.

**Próxima tarea concreta:** el titular configura las claves Paper de Alpaca en `.env.local`, arranca el servidor local y verifica el primer cierre real de NVDA. Después se amplía a MSFT, META y AMZN en una petición agrupada, sin tocar `main`.



## Estado de ejecución — 03-12-2026

### Vertical slice 1 implementado en código (pendiente de activar con claves del titular)

- [x] Inspección de HTML, CSS, JS y README del prototipo; se conserva la interfaz original.
- [x] Adaptador Alpaca IEX para barras diarias de NVDA, con una única petición y sin paginación automática.
- [x] Normalización OHLCV y validación de orden, duplicados, OHLC, volumen, histórico mínimo y frescura.
- [x] Cálculo determinista de SMA20/SMA50, RSI14, ATR14, volatilidad anualizada 20d y variación diaria.
- [x] Servidor local sin persistencia de barras y sin caché ni persistencia.
- [x] Pruebas Node.js sin dependencias para normalización, calidad e indicadores.
- [ ] Activar la cuenta Paper Only del titular y añadir claves localmente en `.env.local`.
- [ ] Ejecutar y verificar la consulta real de NVDA en el ordenador del titular.

**Siguiente entregable:** ejecutar las pruebas locales del motor y validar el primer resultado de NVDA con datos reales. Después, revisar un feed gratuito apto para varios tickers y ampliar el universo a 3–5 acciones USA. No añadir IA de noticias hasta disponer de una fuente de eventos con términos y límites compatibles.
\n\n## Estado de ejecución — 04-12-2026\n\n- [x] Primer motor técnico determinista experimental `technical-v0.1` creado en `src/signals/technical-engine.mjs`.\n- [x] Estados `buy`, `wait`, `avoid` y `abstain`; la puntuación representa cumplimiento de reglas, no probabilidad de éxito.\n- [x] El endpoint local `/api/nvda` incorpora la señal y sus razones; niveles sólo se publican para un candidato de compra.\n- [x] El radar principal deja de presentar las cuatro tarjetas ficticias como oportunidades: muestra sólo NVDA real y permite filtrar el estado.\n- [x] Tests unitarios añadidos en `tests/technical-engine.test.mjs`; pendientes de ejecución local.\n- [ ] Validar la lógica con histórico fuera de muestra y costes realistas antes de considerar cualquier señal operativa.\n- [ ] Añadir más tickers sólo cuando se confirme fuente gratuita, cuota y términos de uso.\n- [ ] Ingerir noticias/resultados y estructurarlos con IA gratuita/local después de validar la fuente.\n