> **Decisión vigente añadida el 03-12-2026 — prevalece sobre restricciones históricas incompatibles:** el usuario autoriza avanzar con datos reales y consumir APIs/servicios exclusivamente cuando el uso sea completamente gratuito. Coste máximo absoluto: 0 €. No tarjetas, trials que puedan convertirse en pago, cargos automáticos, planes de pago ni cuotas de pago. La autorización no incluye crear cuentas en nombre del usuario, contactar proveedores ni compartir credenciales. Mantener el producto para un único usuario privado.
>
> Se cambia la prioridad: construir una versión funcional sobre el prototipo existente. No esperar a cerrar la cobertura europea completa. Empezar con pocos activos reales, idealmente USA EOD, y añadir Europa por mercados sólo cuando haya fuente gratuita técnicamente apta y con términos compatibles. La IA interpretará noticias/resultados y explicará catalizadores; los precios y niveles procederán de datos observados y reglas deterministas. Cada señal incluirá rango de entrada, máximo aceptable, objetivo, invalidación, horizonte, evidencia y opción de abstención.
>
> La investigación europea masiva queda pausada. Los informes existentes se conservan como histórico y se consultan sólo para resolver una integración concreta. El prototipo `prototype/` fue solicitado por el usuario y es la base visual del producto.

---

# Decisions Log

## Confirmadas
- Producto informativo; no broker ni ejecución automática.
- Activos: acciones, ETF y criptomonedas.
- Mercados principales: Estados Unidos y Europa.
- Tres horizontes: corto (1–10 días), medio (2 semanas–6 meses), largo (6–36 meses).
- Señales de compra, venta/evitar exposición y oportunidades tras caídas/rebotes.
- Enfoque conservador; abstención válida; calidad sobre cantidad.
- Precio observado, frescura y niveles de entrada/salida explícitos.
- No perseguir precio si supera máximo de entrada.
- PWA mobile-first, sin app nativa.
- Telegram y resumen semanal por email.
- Un único usuario privado; sin acceso compartido ni redistribución.
- Ledger inmutable y evaluación objetiva.
- Prioridad inicial absoluta al coste cero; reconsiderar pagos sólo tras validar el sistema gratuito y medir sus límites.
- IA estructura noticias; reglas deterministas deciden señales.

- GitHub es la fuente persistente de verdad del proyecto; los chats son temporales.
- Todo chat debe cerrar con un siguiente paso inequívoco: pregunta concreta para continuar o prompt de relevo completo para un chat nuevo.

## Restricciones
- No asumir acceso a InvestingPro.
- No centrar noticias sólo en Expansión.
- No scrapear contenido protegido ni usar suscripciones personales para extracción automatizada.
- No contratar sin autorización.
- No programar aplicación funcional antes de validar datos, licencias, costes y arquitectura.
- No presentar hipótesis como decisiones.
- No dejar al usuario sin una acción clara al terminar un chat; aplicar docs/WORKFLOW.md.

## Hipótesis / candidatas no aprobadas
- GitHub Actions u otro scheduler gestionado.
- Supabase/Postgres.
- PWA estática.
- Telegram Bot API y proveedor SMTP/email.
- Proveedores de mercado y noticias listados en DATA_SOURCES.md.

## Cuestiones abiertas
1. ¿Qué licencia permite un dashboard privado para tres personas, con datos/derivados, histórico, Telegram y email?
2. ¿Qué bolsas europeas y ETF son imprescindibles?
3. ¿Qué latencia es necesaria para cada horizonte y tipo de señal?
4. ¿Qué definición formal tendrán compra moderada/fuerte y venta/evitar?
5. ¿Cómo se definirán entrada, máximo, objetivo, stop, caducidad e invalidación por estrategia?
6. ¿Qué universo inicial y benchmarks se utilizarán?
7. ¿Qué mecanismo de autenticación separa a los tres usuarios?
8. ¿Qué proveedor de email, hosting, base de datos y scheduler cumple límites/coste?
9. ¿Qué política de retención y uso de datos con modelos LLM permite cada proveedor?
10. ¿Qué criterios cuantitativos autorizan pasar de paper trading a uso continuado?

## Registro de cambios
- 2026-11-24: primera consolidación documental a partir del contexto del proyecto. Investigación documental inicial de proveedores; ningún proveedor aprobado.
- 2026-11-24: README actualizado; se establece GitHub como fuente persistente de contexto y protocolo de relevo entre chats.
- 2026-11-24: se formaliza el cierre obligatorio de cada chat con pregunta concreta o prompt de relevo completo; detalle en docs/WORKFLOW.md.


## Decisiones y conclusiones de licencia — escenario histórico de tres usuarios (24-11-2026)

**SUPERADO:** este bloque documenta por qué se abandonó el uso compartido. No representa el alcance ni los criterios actuales.

### Conclusiones confirmadas documentalmente
- El caso de uso objetivo es un único dashboard autenticado para tres familiares adultos, con backend centralizado, cotizaciones/históricos, indicadores y señales comunes, backtesting, alertas Telegram/email y procesamiento IA/LLM. No hay empresa, ingresos ni ánimo de lucro.
- **No equiparar uso privado/no comercial con permiso de redistribución.** El dato mostrado a los otros dos usuarios, o una señal/alerta derivada, puede ser display o distribución a terceros.
- EODHD personal: explícitamente una persona; prohíbe compartir incluso con familia, dashboards privados y outputs con otras personas. Sólo permite derivados/backtests para uso exclusivo del titular. (https://eodhd.com/help/personal-use)
- FMP individual: sólo beneficio personal individual; prohíbe mostrar/distribuir datos o señales/outputs sustanciales a otros. IA permitida sólo para análisis individual, no para beneficio de otros. (https://site.financialmodelingprep.com/terms-of-service)
- Massive individual: sólo uso propio personal; compartir datos/servicios a otros prohibido. Resultados no reconstruibles pueden conservarse para uso propio; datos deben eliminarse en 30 días al acabar licencia. IA externa sólo como procesador por cuenta del usuario y no para terceros, salvo permisos. (https://massive.com/legal/market-data-terms-of-service)
- Finnhub: planes publicados personales; prohíbe compartir datos o derivados sin autorización escrita y exige borrar datos al acabar suscripción. (https://finnhub.io/terms-of-service)
- Alpha Vantage: términos personales/no comerciales consideran comercial facilitar a otros acceso directo o indirecto a información. (https://www.alphavantage.co/terms_of_service/)
- Twelve Data: diferencia uso interno, display y redistribución; los derechos de derivados exigen que no se pueda reconstruir el dato; display/redistribución depende de tier/add-on/acuerdo y derechos de exchange. No hay confirmación de que tres familiares sean Authorized Users. (https://support.twelvedata.com/en/articles/5332349-commercial-and-personal-usage)
- Alpaca: el feed sandbox IEX documentado para pruebas tiene una excepción de redistribución, pero no es autorización de producción; SIP/feeds de producción requieren acuerdos y clasificación de usuarios. No aprobar sin acuerdo escrito.
- Stooq: licencia de API/redistribución no verificada; ausencia de términos legibles no es permiso.
- GDELT: permite uso y redistribución de sus datasets con atribución y enlace; no concede derechos sobre el contenido protegido de las noticias enlazadas. (https://www.gdeltproject.org/about.html)
- Marketaux: API entrega snippets y enlaces; los TOS públicos consultados no resuelven de forma suficiente los derechos de display compartido/redistribución de la API. Requiere aclaración.
- Ningún proveedor ha sido contratado, ninguna consulta enviada y no se han usado credenciales ni consumido cuotas.

### Decisiones de control
- No aprobar planes personales para el dashboard de tres personas por el mero hecho de que el uso sea familiar, privado, autenticado y gratuito.
- Exigir confirmación escrita contractual que cubra por separado: display a tres personas, históricos y almacenamiento/backtesting, outputs derivados y señales, alertas Telegram/email, uso IA/LLM, retención/borrado y derechos de proveedores/exchanges subyacentes.
- La respuesta «uso no comercial permitido» no basta. Debe identificar explícitamente los tres usuarios y el flujo de datos.
- GDELT queda como candidato documental para metadatos/eventos, con atribución y sin reutilizar texto completo de terceros.
- No cambiar arquitectura ni iniciar desarrollo hasta cerrar el bloqueo de licencias y costes.

### Hipótesis abiertas
- Twelve Data podría ofrecer una combinación de plan Business/Venture y permisos de display/derivados adecuada, pero no está confirmado ni presupuestado.
- Alpaca podría ser útil para datos USA bajo acuerdo específico; no se conoce coste total de producción y reporting para tres usuarios.
- Una arquitectura con un único titular que calcula y comparte sólo señales puede seguir siendo redistribución de derivados; no considerarla solución sin autorización expresa.
- Tres cuentas individuales separadas podrían autorizar análisis propio independiente, pero no el dashboard centralizado ni señales comunes.

### Registro de cambios
- 2026-11-24: auditoría documental de licencias para el caso de tres familiares; se añaden conclusiones, matriz de derechos y plantillas de consultas en DATA_SOURCES.md.


## Cambio de alcance confirmado — 24-11-2026

- **Market Radar será exclusivamente para uso privado de un único usuario: el titular.** No habrá dashboard compartido con familiares, cuentas adicionales, invitados ni acceso de terceros.
- Cotizaciones, históricos, indicadores, señales, backtesting e informes serán sólo para análisis del titular y no se compartirán ni publicarán.
- Telegram y email, si se implementan, enviarán alertas únicamente al titular.
- IA/LLM se utilizará como herramienta de análisis personal, sujeto a las restricciones de cada proveedor de datos y del proveedor de IA.
- Esta decisión sustituye el requisito previo de tres familiares y deja sin efecto la necesidad de negociar licencias de display multiusuario. La auditoría anterior se conserva como histórico, no como requisito vigente.
- No implica que cualquier plan gratuito/personal permita automáticamente almacenamiento ilimitado, uso de LLM, automatización o retención tras cancelar. Esos derechos siguen pendientes de verificar proveedor por proveedor.
- No contratar, pagar, usar credenciales ni consumir cuotas sin autorización expresa. No desarrollar la aplicación hasta completar la selección documental y la validación técnica.



## Prioridad gratuita-first confirmada — 24-11-2026
- La fase inicial debe utilizar exclusivamente fuentes y servicios gratuitos, siempre que las licencias permitan el uso previsto.
- No contratar, activar pruebas de pago ni consumir cuotas/credenciales sin autorización expresa.
- No se fija un techo de gasto mensual futuro: se reconsiderará el pago sólo cuando exista un sistema gratuito operativo y se conozcan sus limitaciones reales.
- La falta de coste no justifica usar datos sin derechos claros ni sacrificar la integridad de las señales. Si no hay fuente gratuita válida para una cobertura, se documentará el hueco y el sistema deberá abstenerse.
- El alcance sigue siendo un único usuario privado.


## Universo y cadencia de la v1 — 24-11-2026 (actualizado)
- Universo inicial vigente: NVDA, MSFT, META, AMZN, JNJ, ASML (Euronext Amsterdam), SAP (Xetra), SAN (BME Madrid), SPY, VWCE (Xetra), BTC/USD y ETH/USD.
- NVIDIA, Microsoft y Meta son inclusiones expresamente solicitadas por el usuario. JNJ sustituye a CNR para incorporar el sector salud como referencia no tecnológica; CNR queda como posible activo futuro, no como requisito de esta prueba.
- V1 sin intradía ni WebSockets: una actualización diaria EOD y, opcionalmente, una segunda comprobación selectiva de eventos materiales. Objetivo de 1–2 resúmenes/alertas diarios como máximo, sólo si hay cambios relevantes.
- Si los datos gratuitos no son suficientemente frescos o completos, mostrar la limitación y abstenerse; no presentar datos retrasados como ejecutables.
- La selección de instrumentos es un universo de monitorización, no una recomendación de compra ni asignación de cartera.


## Ajuste del universo de prueba — 24-11-2026

- Se sustituye Core Natural Resources (CNR) por Johnson & Johnson (JNJ) en el universo inicial de 12 activos.
- Motivo: incorporar salud como sector no tecnológico y evitar que la única diversificación sectorial propuesta dependiera de una minera de carbón de riesgo cíclico elevado.
- CNR no queda descartada definitivamente; deja de ser necesaria para la primera validación de proveedores.
- JNJ se incluye exclusivamente como instrumento de seguimiento y prueba de cobertura, no como recomendación de inversión.
- La matriz documental de proveedores y consumo EOD queda incorporada en la sección 13 de DATA_SOURCES.md. Ningún proveedor está validado; no se han ejecutado llamadas ni consumido cuotas.
- Primera hipótesis de prueba: EODHD Free (12/20 llamadas teóricas), contraste USA con Alpaca Basic y contraste alternativo con FMP/Alpha Vantage. La selección queda pendiente de pruebas de símbolo, cobertura, calidad, ajustes, histórico y licencia.

---

## Evidencia técnica inicial de proveedores — 24-11-2026

- EODHD devolvió 12/12 instrumentos del universo inicial; Alpaca Basic con feed IEX devolvió 6/6 símbolos USA probados.
- Para NVDA, MSFT, META, AMZN, JNJ y SPY, los 18 cierres EODHD de los días 19, 20 y 23-11-2026 coinciden al céntimo con los valores históricos consultados en Yahoo Finance.
- Los cierres de Alpaca IEX difieren de EODHD una media absoluta aproximada del 0,068% (máximo 0,169%). IEX no representa el volumen consolidado.
- Esto es evidencia técnica favorable, no aprobación de proveedor: muestra pequeña, posible dependencia de fuentes upstream comunes y licencia/retención/IA pendientes.
- La diferencia de `adjustedClose` de JNJ queda explicada por el ajuste retroactivo de EODHD al dividendo de 1,34 USD con ex-date 24-11-2026; no mezclar ajustes entre proveedores sin normalizar metodología y fecha de referencia.

**Decisión:** no seleccionar todavía EODHD ni Alpaca como proveedor de producción. Mantener EODHD como candidato principal multi-mercado y Alpaca IEX como contraste USA mientras se resuelven ajustes, profundidad histórica y licencias.



### Aclaración de ajustes de dividendos — JNJ (24-11-2026)

La diferencia de EODHD `adjustedClose=268.71` frente al cierre raw de 270.05 el 23-11-2026 queda explicada por el dividendo de 1,34 USD con ex-date 24-11-2026. La metodología oficial de EODHD ajusta `adjusted_close` por dividendos y splits; el factor aplicado es (270.05 - 1.34) / 270.05 = 0.99503796. El valor ajustado resultante coincide con el informe. Fuente primaria del dividendo: comunicado oficial de JNJ del 13-10-2026. No se considera una anomalía del cierre raw.


### Autorización y alcance de muestra histórica EODHD — 24-11-2026

El usuario autoriza una prueba técnica adicional acotada, orientada a validar profundidad histórica, siempre que se mantenga el foco en el resultado y no se incurra en costes ni se excedan cuotas. Se prepara una ejecución de exactamente cuatro peticiones para NVDA.US, ASML.AS, VWCE.XETRA y BTC-USD.CC, con barras diarias entre 2025-11-24 y 2026-11-24.

La prueba no consulta Alpaca, no reintenta, no pagina y no amplía la ventana. El usuario debe comprobar que su contador EODHD permite al menos cuatro llamadas adicionales antes de ejecutarla. No se comparte ninguna credencial. La autorización no cubre planes de pago, pruebas de pago ni consumos adicionales.


## Validación histórica EODHD — decisión provisional (24-11-2026)

- Se ha completado una muestra histórica EOD diaria de 12 meses para NVDA.US, ASML.AS, VWCE.XETRA y BTC-USD.CC mediante exactamente cuatro peticiones EODHD.
- Las cuatro consultas fueron aceptadas (HTTP 200); se recibieron 1.125 barras en total y se superaron controles estructurales básicos de fechas, orden, duplicados, OHLC y volumen.
- **Decisión:** EODHD supera provisionalmente la prueba técnica acotada de disponibilidad, cobertura anual y consistencia estructural para estos cuatro instrumentos.
- Esta decisión **no equivale a aprobar EODHD para producción**, ni valida el resto del universo de 12 activos. Siguen pendientes la revisión de licencias y derechos de uso individual, almacenamiento, automatización y LLM; la contrastación independiente de movimientos extremos; la validación de ajustes corporativos; y la evaluación de estabilidad y profundidad histórica suficiente.
- Se mantienen separados `close` y `adjustedClose`; la metodología de ajustes debe normalizarse antes de combinar proveedores o realizar backtests.
- No se autoriza por esta decisión ninguna petición adicional, consumo de cuota, contratación ni prueba de pago.

### Registro de cambios
- 2026-11-24: se registra la conclusión provisional de la muestra histórica EODHD de cuatro instrumentos. Detalle y métricas en docs/DATA_SOURCES.md, sección 17.


---

## Diseño del Explorador de acciones — 24-11-2026

### Confirmado
- El módulo de exploración se centra en acciones cotizadas de EE. UU. y Europa, universo amplio y sin limitación sectorial.
- ETF y criptomonedas quedan fuera de este universo y siguen en seguimiento separado.
- Arquitectura por adaptadores desacoplados para catálogo, precios, fundamentales, noticias y eventos.
- Escaneo EOD diario; sin intradía ni WebSockets. Segunda comprobación sólo para eventos materiales.
- El catálogo de instrumentos no dependerá del proveedor de precios y el ticker no será clave primaria.
- El LLM no decide señales ni modifica las puntuaciones cuantitativas; el filtrado y la decisión final serán deterministas y admitirán abstención.

### Propuesta de mercados iniciales (pendiente de validación final)
- EE. UU.: Nasdaq, NYSE y NYSE American; acciones ordinarias y ADR, excluyendo OTC y valores no equivalentes a acciones.
- Europa: Xetra, Euronext (Amsterdam, Paris, Brussels, Lisbon, Milan), BME y LSE Main Market. Ampliación posterior: SIX, Nasdaq Nordic, Warsaw y otros mercados.
- No describir esta primera fase como cobertura de toda Europa; cobertura explícita por bolsa/MIC.

### Candidatos, no aprobados
- Nasdaq Trader + Massive All Tickers para descubrimiento USA.
- ESMA FIRDS + directorios de bolsa para universo UE/EEE; LSE por fuente separada.
- Massive Stocks Basic como candidato técnico de precios USA, sujeto a clasificación personal/non-professional, licencia, retención y pruebas autorizadas.
- SEC EDGAR para filings/XBRL USA.
- GDELT como detector de noticias/metadatos, con confirmación en fuentes primarias.

### Bloqueos y pendientes
- No existe todavía una fuente gratuita paneuropea de OHLCV EOD automatizable, amplia y con derechos de almacenamiento/uso claros.
- No aprobar Massive, EODHD, Euronext ni BME como fuente de producción.
- No ejecutar llamadas API, usar credenciales, crear cuentas o consumir cuotas sin autorización expresa.
- No iniciar desarrollo del Explorador amplio hasta resolver cobertura/licencia de precios europeos.
- Los hallazgos, límites y enlaces oficiales quedan documentados en docs/EXPLORER_DESIGN.md y docs/DATA_SOURCES.md, sección 18.

### Corrección de vigencia documental
Los bloques anteriores que mencionan tres usuarios, PWA como requisito inmediato, cadencia intradía o universo ETF/cripto como alcance principal son antecedentes históricos o hipótesis superadas. Prevalecen el uso privado de un único titular, el alcance de acciones USA/EU para el Explorador, ETF/cripto separados y la cadencia EOD confirmados en este registro y en docs/WORKFLOW.md / docs/PRODUCT_SPEC.md.


---

## Actualización de fuentes europeas — 24-11-2026

- La investigación confirma que los ficheros públicos MiFIR post-trade pueden ser automatizables: Reglamento Delegado (UE) 2025/1156, arts. 23–25. Esto corrige la hipótesis demasiado tajante de que no existía ninguna fuente gratuita automatizable europea.
- Euronext Trades Files es candidato prioritario para OHLCV propio por venue: CSV, 15 min retraso, 7 mercados, uso gratuito salvo distribución según sus términos. Aún pendiente validar esquema, flags y retención.
- Xetra/Deutsche Börse ofrece JSON.gz post-trade gratuito y descargable, pero se requiere confirmar por escrito el uso automatizado privado/non-display y retención.
- Cboe Europe ofrece CSV de transacciones de sus venues y APA/MTF reportadas; fuente complementaria, no consolidado total.
- BME ofrece JSON post-trade, pero su página restringe el uso a personal/interno; no aprobar job automatizado hasta confirmar condiciones.
- LSEG exige licencia para non-display y otras aplicaciones; no aprobar automatización sin licencia.
- EuroCTP está operativo desde 14-09-2026 y consolida el mercado UE. Minoristas pueden acceder gratuitamente vía web, pero Non-Display Use exige Data Licence; fee schedule publicado indica 4.000 €/mes + 56 €/mes de Web API y 204 €/día de histórico. No viable para el escáner automático con tarifas actuales.
- OHLC.io, Twelve Data y Alpha Vantage no resuelven gratuitamente la cobertura EOD europea completa. Yahoo scraping no permitido por términos.

### Próxima prioridad
Validar Euronext y Xetra como fuentes de transacciones por venue, incluyendo correcciones/cancelaciones, flags y calidad de cierre. Diferenciar explícitamente volumen del venue de volumen consolidado. No ejecutar descargas ni pruebas de datos hasta autorización expresa.


## Decisión — tratamiento legal de feeds públicos europeos (24-11-2026)

El carácter privado/no comercial de Market Radar no se tratará como exención general de scraping o de licencias de datos.

- Euronext Trades Files: la cláusula específica permite gratuitamente el uso sin restricciones salvo distribución. Se considera candidato provisional para procesamiento interno y derivados no distribuidos; no redistribuir datos ni asumir que la disponibilidad de 24h autoriza conservar raw indefinidamente. Minimizar almacenamiento crudo y priorizar OHLCV/indicadores derivados, sujeto a términos.
- Xetra/Deutsche Börse: la Guidance Note V4.0 (01-08-2026) introduce categorías y tarifas non-display para productos MiFIR; Market Radar genera análisis técnico y señales, excluidos de simple analytics. No usar hasta comprobar la tarifa/licencia específica. No contactar con proveedores.
- Cboe: sólo complemento técnico; no basar señales de inversión en el feed debido al disclaimer y a la falta de garantías.
- En todas las fuentes separar automatización, condiciones contractuales, derechos de base de datos, uso non-display, retención y redistribución.


## Decisión — Xetra para el Explorador (24-11-2026)

Descartar Xetra como fuente del screening automatizado en la fase actual. Aunque los ficheros delayed se descargan gratis con 15 minutos de retraso, la política DBAG separa acceso de uso non-display. Market Radar realiza análisis técnico y genera señales, excluidos de simple analytics. La lista de precios v11_01 publica 480 €/mes Entry para Xetra Post-Trade en la categoría tarifada por Device Access, pero deja vacía la columna Other Application Usage; no hay tarifa pública identificada que habilite claramente el uso requerido. No contactar al proveedor ni asumir que la tarifa de 480 € cubre este caso.


## Fuentes europeas post-trade adicionales — 24-11-2026

- Nasdaq Nordic/Baltic se incorpora como candidato fuerte para OHLCV por venue: CSV, 15 min de retraso, ficheros cada minuto y uso no comercial gratuito; la ventana publicada es 48 h, no permiso de retención indefinida. Esquema, flags y completitud pendientes.
- NGM se incorpora como candidato secundario: CSV, 15 min de retraso, 72 h de disponibilidad y uso no comercial gratuito; cobertura y campos transaccionales pendientes.
- SIX Historical Prices no sirve para construir OHLCV completo: ofrece cierre y turnover, no el tape de operaciones. SIX MDDX es un producto licenciado.
- LSEG/TRADEcho y BME siguen bloqueados por incertidumbre sobre non-display/automatización y retención.
- Euronext sigue siendo la prioridad inicial; no se presume autorización de retención indefinida de raw.
- Arquitectura propuesta: adaptadores por venue, normalización de flags/correcciones/deduplicación, OHLCV venue-specific y quality gate; no llamar consolidado al volumen parcial.
- Detalle y fuentes: docs/EUROPEAN_POST_TRADE_RESEARCH_2026-11-24.md.


## Decisión — Nasdaq Nordic/Baltic y NGM (25-11-2026)

- **Nasdaq Nordic Equity:** candidato preferente para un primer piloto acotado, pendiente de inspeccionar un CSV real y resolver la retención histórica. Motivos: CSV delayed oficial, uso no comercial gratuito, ficheros por minuto, afirmación de todos los trades del día por instrumento y especificación NLS pública con identificadores/flags (sin asumir que el CSV replica NLS).
- **Nasdaq Baltic Equity:** mantener como subcandidato; validar por separado formato y cobertura, dado que la guía diferencia XLSX de descarga individual y CSV en Regulatory Reports.
- **NGM:** no descartar, pero no iniciar ingesta todavía. La política v1.4 genera ambigüedad para automatización non-display/Derived Information (7.3, 8 y 9.6), y no autoriza claramente retención perpetua de ficheros gratuitos.
- Para ambos: no hay prueba de retención raw indefinida; 48/72 h son ventanas de disponibilidad, no licencias de archivo. Los CSV exactos no se han inspeccionado y la completitud no está validada.
- Toda barra sería venue-specific, no volumen consolidado. No aprobar señales de volumen/liquidez hasta demostrar cobertura.
- No descargar, crear cuentas, ejecutar APIs, contactar proveedores ni consumir cuotas sin autorización expresa.
- Evidencia y análisis: docs/EUROPEAN_POST_TRADE_RESEARCH_2026-11-24.md, actualización 25-11-2026.

## Decisión — diseño del piloto Nasdaq Nordic Equity (25-11-2026)

- Aprobar únicamente el **diseño documental** de un piloto con un solo CSV, un instrumento y una sesión completa de Nasdaq Nordic Equity.
- No se ha inspeccionado ningún CSV. RTS 1 y NLS no acreditan el esquema del CSV público.
- La reconstrucción será venue-specific: aplicar cancelaciones/enmiendas antes de OHLCV, separar categorías de flags y no mezclar Nasdaq APA.
- La disponibilidad de 48 h y el uso no comercial gratuito no acreditan retención raw ni derivada indefinida. No aprobar almacenamiento histórico ni job recurrente.
- **Bloqueo:** autorización expresa antes de descargar el único fichero de muestra. Sin descargas adicionales, cuentas, contacto, APIs, cuotas ni costes.
- Procedimiento: docs/NASDAQ_NORDIC_PILOT_PLAN_2026-11-25.md.

## Estado de ejecución — autorización Nasdaq Nordic recibida (25-11-2026)

- El usuario autorizó expresamente un único CSV, un instrumento y una sesión completa.
- Muestra candidata: Nokia Oyj (NOKIA), ISIN FI0009000681, MIC XHEL; sesión candidata 25-11-2026.
- No se descargó ningún fichero: la ficha oficial consultada no muestra los datos ni el enlace «Download CSV» en el navegador disponible. No usar APIs ni sustituir el fichero diario por múltiples CSV minuto a minuto.
- La guía general Nasdaq MiFID II menciona disponibilidad de 24 h, mientras la página específica Nordic Equity Post-Trade indica 48 h. Mantener la discrepancia abierta.
- Siguiente paso: recibir el CSV diario único descargado desde la ficha oficial o disponer de acceso funcional a su enlace de descarga. No ampliar la autorización.

## Decisión — ampliación del piloto Nasdaq Nordic a cinco días (25-11-2026)

- El usuario autoriza **un único CSV de cinco días** para Nokia Oyj (NOKIA), ISIN FI0009000681, MIC XHEL.
- La autorización anterior de una sesión queda reemplazada por este alcance: un fichero, un instrumento, todas las sesiones que incluya ese CSV.
- No autoriza ficheros adicionales, otros instrumentos, APIs, endpoints alternativos, automatización, cuentas, contacto ni retención histórica.
- Descarga pendiente: la ficha web accesible no expone el enlace dinámico. Se puede completar el análisis si el usuario adjunta el fichero oficial descargado.

### Nasdaq Nordic CSV — diagnóstico local (26-11-2026)

El primer informe local de \`nokia_20261125_210111.csv\` no es válido para inferir el esquema: el fichero comienza con la directiva Excel \`sep=;\`, que el inspector inicial interpretó como cabecera. Se corrigió \`tools/inspect_nasdaq_csv.py\` para omitirla. Hasta recibir el segundo informe, no asumir cabeceras, campos, número real de trades ni posibilidad de reconstruir OHLCV. El CSV permanece en el equipo del usuario y no se incorpora al repositorio.



### Nasdaq Nordic — interpretación provisional del CSV Nokia (26-11-2026)

- El segundo diagnóstico del único CSV autorizado muestra seis filas y campos `Date`, OHLC, `Average price`, `Total volume`, `Turnover`, `Trades`, `Bid` y `Ask`.
- **Hipótesis preferente:** el fichero contiene barras/estadísticas diarias preagregadas, no un tape de operaciones. No se puede reconstruir ni auditar correcciones individuales a partir de este esquema aparente.
- No interpretar `Bid`/`Ask` como IDs; son candidatos a cotizaciones.
- Añadido `tools/validate_nasdaq_daily_bars.py` para controles locales de consistencia, sin red y sin imprimir valores de mercado.
- No considerar Nasdaq validado: faltan resultado del segundo script, documentación semántica de campos/unidades, prueba de cobertura y aclaración de retención.
- Cualquier resultado se etiquetará como venue-specific; no llamarlo volumen consolidado.
- Se mantiene el alcance: un único CSV de cinco días de Nokia Oyj (NOKIA, ISIN FI0009000681, MIC XHEL). Sin otros instrumentos/ficheros, APIs, cuentas, contacto, cuotas ni costes.

## Nasdaq Nordic — resultado de validación local (26-11-2026)

- El único CSV autorizado de Nokia contiene seis filas de barras/estadísticas diarias aparentes. El validador local detectó cero anomalías críticas estructurales o aritméticas: fechas/números parseables, OHLC coherente, Average price dentro del rango, Bid <= Ask, volumen no negativo y Trades entero/no negativo.
- La validación es **coherencia interna básica**, no prueba exactitud, completitud, cobertura consolidada ni ausencia de sesiones omitidas.
- La documentación oficial de productos Nasdaq Nordic EOD confirma que su cartera de datos incluye estadísticas diarias como high/low, VWAP, average price, trade count, volume y bid/ask al cierre. No se ha identificado de forma concluyente el producto/licencia exacto que originó el CSV del usuario; por tanto no se atribuyen a sus campos definiciones ni derechos de otro producto.
- No llamar VWAP a `Average price` ni interpretar unidad de `Total volume`, moneda de `Turnover` o ámbito de `Bid/Ask` sin documentación específica.
- **Decisión:** piloto técnico local superado sólo en coherencia estructural/aritmética, con limitaciones. Nasdaq Nordic sigue sin aprobarse para producción, señales basadas en volumen, automatización o retención histórica. No contactar, usar APIs/cuotas ni descargar muestras adicionales.

Registro: 26-11-2026.


## Nasdaq Nordic — origen del CSV no identificado (26-11-2026)

- La página oficial MiFID II explica que el `Download CSV` encima de la tabla `Trades` de una acción descarga todas las operaciones del día actual, con 15 minutos de retraso. El CSV del piloto tiene seis filas diarias agregadas; por tanto, no se ha demostrado que sea esa descarga y su estructura no encaja con la descripción del fichero de operaciones.
- La ficha de Nokia tiene componentes separados de histórico de precios y de operaciones. Es plausible que el fichero se exportara desde `Historical Prices Chart`, pero no está confirmado.
- La documentación de Nordic End of Day Reports y la definición de Average Traded Price en las reglas Nasdaq aportan contexto, pero no identifican el producto ni el diccionario de campos del CSV concreto.
- **Decisión:** clasificar el origen exacto y la semántica de las columnas como no identificados. No etiquetar `Average price` como VWAP ni asumir unidad/moneda/ámbito de volumen/turnover. No aplicar términos de licencia de otro producto Nasdaq al fichero.
- El resultado del piloto se limita a coherencia estructural/aritmética básica. Nasdaq no queda aprobado para OHLCV de producción, señales basadas en volumen, automatización ni retención histórica.

Registro: 26-11-2026.


## Decisión — Euronext Trades Files tras revisión documental (02-12-2026)

- **Estado: NO APROBADO** para ingesta automatizada persistente en Market Radar. Mantener como candidato prioritario, no descartado.
- Los términos específicos de Delayed Trade Data confirman acceso gratuito y uso sin restricciones salvo distribución. Esto respalda el uso privado interno, pero la misma página incorpora un aviso que prohíbe copiar o redistribuir sin autorización.
- No se ha encontrado permiso inequívoco para copia sistemática, archivo raw indefinido o retención indefinida de OHLCV derivados.
- El servicio genera CSV bajo petición, con retraso máximo de 15 minutos, UTC y disponibilidad mínima de 24 h. No hay API soportada ni autorización pública explícita para descarga recurrente automatizada.
- La página lista seis clases de producto y siete ubicaciones, pero no publica un universo exhaustivo de acciones ordinarias ni especificación del CSV.
- RTS 1 define campos y flags regulatorios, incluidas cancelaciones CANC y enmiendas AMND; no demuestra que estén presentes en Trades Files.
- No aplicar automáticamente tarifas/condiciones de Non-Display del EMDA a este producto gratuito. El EMDA 01-10-2026 y la nota Euronext de IA son referencias para productos bajo EMDA/EDSA, no una resolución de los términos específicos de Delayed Trade Data.
- OHLCV venue-specific sería técnicamente posible sólo si el CSV contiene trades individuales y campos/flags suficientes; no está probado. No llamar consolidado al volumen de un venue.
- No contactar, crear cuentas, descargar muestras, llamar APIs ni incurrir en costes dentro de esta investigación.
- Informe: docs/EURONEXT_TRADES_FILES_RESEARCH_2026-12-02.md.

**Condición para reconsiderar:** documentación oficial adicional que resuelva copia/retención de raw, retención de OHLCV derivado y automatización soportada, más especificación/muestra autorizada para validar el esquema y correcciones.

## Decisión — NGM tras revisión de Market Data Policy v1.5 (02-12-2026)

- La política v1.5, efectiva 01-10-2026, sustituye la v1.4 analizada anteriormente.
- NGM confirma CSV post-trade retrasado 15 min, disponibilidad 72 h, UTC y uso no comercial gratuito; estos hechos no equivalen a permiso de automatización o archivo histórico.
- La v1.5 permite crear/usar Derived Information (7.2), pero 7.3 y 9.6 introducen obligaciones de relación contractual/notificación. La sección 8 aclara que no hace falta Order Form separado cuando sólo se reciben datos Delayed/EOD, pero no resuelve inequívocamente la notificación de derivados delayed.
- 15.7/15.8 eximen de pago por Display delayed/EOD salvo comercialización; no acreditan de forma inequívoca que todo análisis cuantitativo privado de derivados esté exento de obligaciones.
- 25.5 sólo concede Display perpetuo de datos recibidos y pagados; no acredita retención indefinida de ficheros gratuitos. 12.1 trata de registros de uso/reporting, no de archivo de datos.
- **Decisión: NGM sigue condicionado y NO APROBADO** para ingesta automatizada persistente. No desarrollar adaptador ni almacenar históricos.
- Requisitos para reconsiderar: aclarar uso privado/Derived Information de delayed data; automatización recurrente soportada; retención indefinida raw o derivada; esquema oficial, flags/correcciones y cobertura por MIC.
- Informe: docs/NGM_MARKET_DATA_POLICY_REVIEW_2026-12-02.md.



## Decisión — alternativas europeas adicionales (02-12-2026)

- **Spotlight Stock Market:** candidato condicionado, NO APROBADO. Política v2026.2 efectiva 05-11-2026; real-time comercializado desde 01-10-2026, separado del delayed gratuito. El delayed interno es gratuito en términos generales y los ficheros post-trade incluyen campos regulatorios/flags; no se ha resuelto inequívocamente el Non-Display automatizado ni la retención indefinida de los ficheros gratuitos o derivados.
- **Cboe Europe:** no usar como fuente primaria de señales. La página nueva ofrece CSV minuto a minuto y fichero diario, pero la página legacy con instrucciones wget está deprecated; el esquema legacy no se traslada al nuevo producto sin prueba. Disclaimer actual indica que no debe usarse para decisiones de inversión y no garantiza exactitud/completitud/secuencia. Retención indefinida no acreditada.
- **Warsaw Stock Exchange (GPW):** descartar para fase gratuita-first. Product B menciona volumen de cada operación, pero no se localizó acceso público gratuito automatizable con esquema. El acuerdo público contempla licencias, Subscriber Agreement y condiciones de uso privado/non-display; la vigencia general del PDF consultado no se ha resuelto plenamente.
- **Deutsche Börse/Xetra:** mantener decisión de descarte. JSON.gz retrasado y automatizable técnicamente, pero el uso cuantitativo Non-Display y la retención indefinida no están autorizados claramente.
- El Reglamento Delegado (UE) 2025/1156, arts. 24–25, mejora los requisitos de formato y extracción automatizada de datos delayed; no concede licencia non-display ni derechos de archivo histórico.
- **Decisión global:** ninguna nueva fuente aprobada. No desarrollar adaptadores, descargar datos ni iniciar ingesta.
- Informe: docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md.


## Decisión — Aquis Exchange (AQXE/AQEU) (02-12-2026)

- Aquis publica ficheros Current (último día, ≥15 min retraso) y Previous (día anterior completo), machine-readable, divididos en grupos geográficos. Son operaciones de los MTF AQXE/AQEU, no del mercado primario consolidado.
- El feed técnico v4.2 documenta campos de trades (precio, cantidad, timestamp, tradeRef, MIC, MMT flags), Security Reference (ISIN, moneda, MIC) y Trade Bust. No asumir que ese esquema es idéntico al de los ficheros públicos de Statistics.
- Los términos permiten uso interno, Non-Display y Derived Works según el Order Form, pero limitan almacenamiento raw a auditoría/registros internos/ley y no permiten sustituir una licencia Historical Data. La tarifa de Historical Data es £5.000 one-off o £560/mes.
- Aunque la Fee Schedule indica acceso gratuito a delayed data por MiFIR, no se ha aclarado si eso exime del contrato/fee Non-Display para ingesta automatizada individual. La propiedad intelectual de Derived Works corresponde al Customer, pero no se confirma retención perpetua al terminar la licencia.
- **Estado: CONDICIONADO — NO APROBADO.** No descargar ni desarrollar adaptador.
- Informe: docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md.


## Decisiones — Wiener Börse y Borsa İstanbul (02-12-2026)

- **Wiener Börse / partner exchanges:** CONDICIONADO, no aprobado para gratuito-first. El MDA vigente 01-10-2026 permite uso ilimitado tras terminar el contrato de datos recibidos durante su vigencia para los fines pactados (cláusula 2.3); Non-Display Fees no se cobran por delayed/EOD y los derivados no reversibles/no sustitutivos quedan como propiedad del usuario (4.9.4). Pero exige acuerdo directo para Non-Display; los ficheros tick-by-tick cuestan €1.445,89/mes (Vienna), €660 (Ljubljana), €614,40 (Prague), €600 (Zagreb), más SFTP €150/mes. No se ha confirmado el esquema del fichero ni que el producto MiFID delayed sea un tape individual completo.
- **Borsa İstanbul:** DESCARTADO. Ficheros CSV públicos son agregados (valor, volumen, número de contratos); el tape individual EOD con precio/cantidad está documentado para distribuidores contratados. Histórico comercializado por DataStore.
- Informe: docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md.


## Decisión — seguimiento documental Wiener Börse, Aquis y Spotlight (02-12-2026)

- **Wiener Börse MiFID Post-Trade delayed: DESCARTADO como fuente de trades individuales.** La documentación oficial dice que ofrece el último precio negociado neteado con tamaño, no cada ejecución. El producto tick-by-tick es distinto, de pago y con esquema todavía no validado. La cláusula de retención ilimitada del MDA no transforma el producto MiFID en un tape completo.
- **Aquis: CONDICIONADO — NO APROBADO.** Se confirma que Current/Previous son ficheros públicos machine-readable delayed. La especificación v4.2 documenta feeds multicast, no el formato de los ficheros públicos. No atribuir sus campos Trade/ISIN/MIC/MMT/Trade Bust a esos CSV. La gratuidad MiFIR no acredita exención Non-Display; raw storage limitado y derivados sin perpetuidad confirmada.
- **Spotlight: CONDICIONADO — NO APROBADO.** La oferta delayed post-trade declara CSV, flags regulatorios y actualizaciones cada minuto; la página Nasdaq indica 48 h de disponibilidad. La política v2026.2 deja una tensión no resuelta entre uso interno delayed sin fee (5.3) y Non-Display automatizado para análisis/cálculo (4.1–4.5). No concede archivo perpetuo de delayed files ni derivados.
- **Decisión global: ninguna fuente aprobada.** No iniciar adaptadores ni ingesta. No descargar datos, crear cuentas, ejecutar APIs/cuotas ni contactar proveedores.
- Informe: docs/EUROPEAN_CANDIDATES_FOLLOWUP_2026-12-02.md.

## Decisión — LSEG, Cboe Europe y SIX (02-12-2026)

- **LSEG TRADEcho EU:** candidato técnico prioritario, **NO APROBADO**. CSV delayed público minuto a minuto, campos transaccionales detallados y consolidado diario ECEU. No se ha probado que cada fila sea una ejecución individual; faltan semántica de correcciones/cancelaciones, esquema completo y mapping ISIN. La regulación UE facilita extracción automatizada de post-trade delayed, pero no concede archivo perpetuo. Uso interno parece favorable, pero no se ha encontrado concesión expresa para retención raw ni derivados indefinidos.
- **Cboe Europe:** **NO APROBADO; descartar para señales de inversión** mientras el disclaimer de la página pública prohíba confiar en los datos para decisiones de inversión. La política 2026 confirma análisis interno delayed/historical sin fee ni Data Agreement; no concede retención perpetua. Esquema del CSV público no validado.
- **SIX:** **DESCARTADO** para tape de acciones gratuito. Histórico público de cierre/turnover y operaciones individuales retrasadas documentadas para bonos CHF, no para acciones.
- **Deutsche Börse/Xetra:** mantiene el dictamen anterior; no hay evidencia documental nueva que resuelva Non-Display y retención indefinida.
- **Decisión global:** ninguna fuente europea gratuita cumple los requisitos demostrados. Cerrar la búsqueda genérica de tapes gratuitos. Sólo se justifica una última comprobación documental focalizada en LSEG para derechos de automatización privada y archivo indefinido; si no se acredita, cerrar la vía europea gratuita-first.
- Informe: docs/EUROPEAN_LSEG_CBOE_SIX_RESEARCH_2026-12-02.md.


## Decisión técnica — primera fuente USA EOD (03-12-2026)

- **Aprobada para piloto privado:** Alpaca Trading API / Market Data API, feed `iex`, barras diarias de NVDA.
- **Plan:** Basic gratuito asociado a una cuenta Paper Only; Alpaca documenta que Paper Only es global y gratuito. No se requiere operar ni depositar fondos. No se autoriza ninguna activación de plan de pago; si el alta exige tarjeta, depósito o compromiso económico, detenerse.
- **Cuota:** Basic indica 200 llamadas históricas/minuto. La aplicación hace una petición por consulta de NVDA, sin paginación ni polling, con límite local de 10 consultas/minuto y sin caché ni persistencia.
- **Calidad/alcance:** IEX es un único venue y representa aproximadamente el 2,5 % del volumen estadounidense; no es SIP ni volumen consolidado. Se etiqueta siempre como IEX. Barras ajustadas por splits, no dividendos.
- **Términos y retención:** uso individual/no profesional del titular, sin redistribución. Las claves no llegan al navegador ni a GitHub. Las barras no se almacenan en disco ni se envían a IA; el servidor local las mantiene en memoria durante 15 minutos.
- **No aprobados:** Alpha Vantage (ambigüedad/alcance de uso personal y 25 llamadas diarias) y FMP Basic (restricciones a archivo/almacenamiento y condiciones específicas de IA incompatibles con el ledger de datos brutos).
- **Resultado:** esta integración sólo proporciona precio EOD e indicadores descriptivos. No genera recomendación, entrada, objetivo ni stop; se abstiene hasta que exista un motor cuantitativo versionado y validado.
\n\n## 04-12-2026 — Primer motor de señales técnico\n- Se implementa `technical-v0.1` como filtro cuantitativo experimental, no como estrategia probada.\n- Reglas: tendencia por precio/SMA20/SMA50, momentum RSI14 y control de extensión con ATR14.\n- Salidas: `buy` (candidato), `wait`, `avoid` o `abstain`; el score mide cumplimiento de reglas, nunca probabilidad de rentabilidad.\n- El radar de oportunidades deja de mostrar oportunidades simuladas y sólo presenta el resultado de NVDA real. Las pantallas restantes conservan demo y deben estar identificadas como tal.\n- No se añaden alertas externas ni IA de noticias todavía. Primero validar motor, ampliar datos reales y verificar términos/costes.\n
## Simplificación funcional confirmada — 04-12-2026 (vigente)

Esta decisión prevalece sobre descripciones anteriores de una interfaz con puntuaciones, múltiples niveles y tarjetas extensas.

- La interfaz principal debe comunicar sólo: **COMPRAR hasta X**, **MANTENER/ESPERAR**, o **VENDER a X**.
- El precio máximo de compra y el objetivo/umbral de venta los calcula el motor con datos reales y reglas versionadas.
- Una señal de venta sólo cierra una señal de compra previa registrada por el radar; no presupone que el usuario tenga esa acción en cartera.
- Se cierra la señal por objetivo, stop o invalidación técnica. Si una misma vela diaria toca objetivo y stop, se adopta el supuesto conservador de que el stop ocurre primero.
- La IA interpreta noticias/resultados y puede reforzar, bloquear o invalidar una señal, pero nunca inventa precios ni activa una compra por un titular aislado.
- El histórico registra señales antes de conocer su resultado y conserva resultados negativos.
- Coste total 0 €. La cobertura se amplía sólo cuando la fuente gratuita, sus cuotas y sus términos sean aptos.

### Universo piloto vigente

NVDA, MSFT, META, AMZN y CNI (Canadian National Railway, ticker estadounidense). Esta selección sustituye el universo demo anterior para el primer escaneo real; no implica que Europa, ETF o cripto queden descartados a largo plazo.

### Implementación parcial — no confundir con producto terminado

- Se ha añadido escaneo multi-símbolo EOD Alpaca IEX, ledger local de señales y evaluación forward.
- El histórico actual mide retornos desde el cierre observado al emitir la señal; no representa fills reales ni rentabilidad ejecutable.
- El motor técnico `technical-v0.1` no está validado con backtesting.
- La capa de noticias/IA todavía no está implementada.
- El proceso local debe permanecer encendido para registrar nuevas sesiones. Aún no hay alertas externas ni ejecución en nube.

## Integración inicial de noticias — 04-12-2026

- Se implementa GDELT DOC como descubridor de titulares/metadatos y Ollama local como extractor JSON estructurado.
- Una petición GDELT por escaneo EOD; sin reintentos, sin descarga de cuerpo completo y sin persistencia de noticias.
- Modelo provisional `qwen2.5:3b`, configurable, no descargado automáticamente. La calidad del modelo y su rendimiento en el equipo del titular están pendientes.
- La IA no propone precios, no activa compras por noticias positivas y no puede sustituir las reglas deterministas. Si falta contexto de noticias, se bloquean nuevas compras técnicas.
- Sólo se permite invalidación por riesgo negativo de alta materialidad/confianza y procedencia de dominio primario potencial para el mismo emisor. No se declara el hecho verificado: se requiere validación externa.
- El histórico de señales continúa guardando únicamente datos derivados; ni OHLCV ni texto de noticias se persisten.
- Esta es una integración experimental, no una estrategia validada ni una señal fiable.


### Ampliación de fuentes primarias — 04-12-2026

- Se integra SEC EDGAR como fuente primaria opcional para los cinco emisores del piloto.
- La consulta requiere `SEC_USER_AGENT` local identificable con correo de contacto; no se inventa ni se comparte dicho dato. Sin configuración, no se realizan llamadas SEC.
- Se analiza un extracto inicial limitado a 3.000 caracteres del documento principal del último filing material reciente por emisor. No se archiva ni persiste el documento.
- El análisis sigue siendo preliminar: un extracto parcial y un LLM local no certifican que el evento esté completo ni verificado. La validación factual y semántica sigue pendiente.


### Umbrales de evidencia para el filtro de noticias — 04-12-2026

- Una señal técnica BUY sólo supera el filtro de noticias si existe evidencia primaria potencial del mismo emisor, confianza del modelo ≥0,65, sin rumor y sin confirmación pendiente.
- Un catalizador negativo de alta materialidad con confianza ≥0,8 y fuente primaria invalida la señal activa. Si la confianza está entre 0,65 y 0,8, bloquea una nueva compra pero no fuerza la salida de una señal activa.
- Estos umbrales son controles conservadores iniciales, no probabilidades calibradas. Deben revisarse con ejemplos etiquetados y seguimiento prospectivo.


## Arquitectura cloud gratuita — 05-12-2026 (candidata, pendiente de validación)

- El requisito de 0 € se mantiene absoluto: sin tarjeta, sin Workers Paid, sin créditos prepago y sin cargos por exceso.
- Cloudflare Pages + Workers/Cron + D1 + Workers AI + Access es la candidata principal para evitar que el PC permanezca encendido.
- Telegram Bot API es el candidato de notificaciones, sólo a un chat privado.
- GitHub Actions no será el scheduler del producto: los eventos schedule se ejecutan en la rama predeterminada, pueden retrasarse y el uso de repositorios privados está sujeto a cuotas/facturación.
- No se fija aún modelo de IA: Llama 3.2 1B y 3B aparecen obsoletos desde 20-11-2026.
- Límites de Cloudflare Free que condicionan diseño: 10 ms CPU por ejecución Worker/Cron, 5 Cron Triggers por cuenta, 10.000 Neurons/día y límites diarios D1. El exceso debe provocar abstención/fallo controlado, nunca un upgrade.
- Pages debe estar protegido con Cloudflare Access tanto en producción como en previews; la API valida JWT.
- No se han creado cuentas, recursos, credenciales ni desplegado servicios. La arquitectura no está aprobada para producción hasta verificar alta sin tarjeta, modelo, CPU, cuotas, términos y privacidad.
- Alpaca IEX sigue siendo piloto USA parcial; Europa no tiene fuente aprobada.
- Evidencia y enlaces: `docs/CLOUD_FREE_ARCHITECTURE_REVIEW_2026-12-05.md`.

## Vertical slice cloud (06-12-2026)

Cloudflare sigue como arquitectura candidata, no producción. Worker privado valida JWT de Access, separa Cron/API/adaptadores/IA/persistencia y mantiene un Cron por símbolo. El slice sólo emite WAIT/ABSTAIN hasta validar filtro de evidencia; AI_MODEL no está fijado. D1 guarda sólo señales derivadas y metadatos estructurados. Sin despliegue, cuentas ni llamadas reales.

- El binding AI se omite de wrangler.toml local porque Wrangler confirma que Workers AI sigue siendo remoto en dev local; no usar hasta autorización expresa.


Corrección del adaptador Alpaca (07-12-2026): la API histórica limita por defecto el inicio al comienzo del día si no se informa start. El adaptador Worker ahora fija ventana de 180 días, solicita las 65 barras más recientes en descendente y las revierte en memoria para el motor cronológico. No se guarda OHLCV. Test mock específico añadido. Referencia: https://docs.alpaca.markets/us/reference/stockbarsingle-1.


## Revisión local/emulada de persistencia y fallos — 07-12-2026

- El entorno de esta sesión no contiene checkout Git ni `sources/`; la inspección y documentación se hacen directamente en la rama remota. No se pudieron repetir pruebas locales ni emulación Wrangler.
- Se mantienen como hallazgos de la revisión remota anterior: la escritura de señal/evaluaciones no es transaccional; un fallo D1 durante Cron puede quedar silenciado y sin registro; `/api/health` confirma respuesta del Worker, no salud de D1. No se ejecutó Cron ni se llamó a proveedores.
- Próxima implementación en checkout: tests con mocks que fuercen fallo de escritura D1, comprueben que el error queda observable sin registrar datos sensibles y definan la semántica de health ante D1 no disponible. Evaluar batch/transacción D1 para mantener señal y evaluaciones atómicas.
- Access en producción/previews sólo se revisará cuando exista un entorno autorizado. IA sigue desactivada hasta verificar vigencia, licencia, cuota y ausencia de facturación. CPU real 10 ms sigue bloqueado hasta confirmación manual de alta Free sin tarjeta y autorización explícita.


## Resiliencia de ledger/cron/health — implementación en rama, 07-12-2026

- `saveSignal` agrupa el upsert de señal y las evaluaciones en `DB.batch()`, para que la escritura sea atómica según la semántica transaccional de D1.
- Un fallo de escaneo programado se registra como `radar_scan_failed` con símbolo y cron solamente; el mensaje/cuerpo de excepción no se registra.
- `/api/health` conserva su comprobación de proceso y declara `dependencies.database: not_checked`; no ejecuta consultas D1.
- Se añadieron tests con mocks para fallo de batch, fallo del scan programado y health sin consulta D1. No ejecutados en esta sesión porque no hay checkout local; no declarar verificación hasta ejecutarlos.


## Auditoría del vertical slice cloud — 09-12-2026
- El primer slice Worker/API/Cron/Access/adaptadores/D1 ya existe en la rama y se conserva como candidato, no producción.
- La revisión remota identifica pendientes: contrato UI para datos nulos/calidad/ABSTENERSE, histórico de evaluaciones derivadas, Telegram aún no implementado y CPU real de 10 ms sin demostrar.
- No se ejecutaron pruebas ni Wrangler en esta revisión por ausencia de checkout local; no se atribuyen resultados nuevos a la suite histórica 33/33.
- Se mantiene bloqueado cualquier despliegue, cuenta, recurso, tarjeta, facturación, llamada a proveedor o consumo de cuota.
- Detalle: `docs/CLOUD_VERTICAL_SLICE_AUDIT_2026-12-09.md`.
