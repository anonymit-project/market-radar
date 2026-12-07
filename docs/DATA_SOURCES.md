# Data Sources — evaluación preliminar

**Estado:** investigación documental inicial; ningún proveedor está validado ni contratado. Precios y límites son los publicados en las páginas oficiales consultadas el 24-11-2026; pueden cambiar. Confirmar siempre el plan aplicable y los derechos por escrito antes de producción.

**Nota de vigencia:** las secciones 2–8 contienen una evaluación preliminar anterior y referencias al escenario multiusuario. La selección vigente es exclusivamente individual y gratuita-first; prevalecen las secciones 10–11. No utilizar las conclusiones de las secciones antiguas como requisitos actuales.

## 1. Criterios de validación
- Cobertura por país, bolsa, MIC, activo y ticker.
- Endpoint exacto, granularidad, frescura/latencia y disponibilidad histórica.
- Calendarios, splits, dividendos, ajustes y símbolos deslistados.
- Cuotas por minuto/día, pesos de endpoint, concurrencia y límites de WebSocket.
- Precio mensual real, facturación anual, impuestos y add-ons.
- Derechos de almacenamiento, caché, uso interno, uso privado individual del titular, derivados, redistribución y uso con IA.
- Fiabilidad, SLA, soporte, estabilidad de esquemas y pruebas reproducibles.

## 2. Proveedores de mercado

| Proveedor | Plan gratuito / precio público visto | Cobertura y capacidades publicadas | Lectura inicial |
|---|---|---|---|
| EODHD | Free: 20 llamadas/día, un año EOD. EOD All-World $19.99/mes; EOD+Intraday $29.99/mes; All-in-One $99.99/mes (página personal consultada; precios comerciales pueden diferir). | EOD acciones, ETF, fondos, índices, FX y cripto; 70 bolsas listadas según Exchanges API; intradía y websocket en plan superior. | Candidato fuerte para histórico multi-mercado económico; el free es insuficiente. Verificar composición de fuentes y derechos de uso para tres usuarios. |
| Twelve Data | Basic $0: 8 créditos/min y 800/día. Grow desde $29/mes; más créditos y mercados en tiers superiores. | Basic incluye US equities/ETF, FX y cripto en tiempo real; Grow anuncia EOD global equities/ETF; Pro incluye datos europeos en tiempo real. | Buen candidato para prueba de API y comparación; cobertura de Europa en tiempo real parece exigir tier superior y add-ons/licencias. |
| FMP | Basic $0: 250 llamadas/día; Starter $19/mes facturado anual; Premium $49; Ultimate $99. | Free EOD y referencia; Starter declara US, histórico y noticias; Premium amplía histórico e intradía; Global coverage en Ultimate. | Muy interesante para prototipo de fundamentals, pero cobertura geográfica completa y display requieren comprobarse. |
| Massive (antes Polygon) | Stocks Basic $0: 5 llamadas/min, EOD, dos años y 100% market coverage; Starter $29/mes, 15 min delayed; tiers superiores $79/$199. | Planes por clase de activo; APIs de agregados, snapshots y WebSocket según tier. La página de stocks no equivale a cobertura europea global. | Buen candidato para histórico/mercado USA; no asumir que el plan individual permite compartir datos. |
| Alpaca | Basic gratis; Algo Trader Plus $99/mes. | Acciones/ETF USA; free usa IEX, paid SIP consolidado; historial desde 2016; free limita historial reciente a últimos 15 minutos según tabla de documentación. | Feed gratuito no representa todo el volumen consolidado. No resuelve Europa ni cripto global por sí solo. |
| Finnhub | Plan y límites deben confirmarse en pricing actual y cuenta. | APIs de candles, quote, news, filings, earnings, ETF y crypto; algunas noticias/funciones tienen restricciones geográficas (p. ej. company-news documentado para Norteamérica en OpenAPI consultado). | Candidato de amplitud funcional; no aprobar sin verificar cuotas y endpoints exactos en documentación oficial. |
| Alpha Vantage | 25 solicitudes/día gratis; proyectos open-source/educativos verificados pueden tener excepción. | Amplia API; real-time y 15-min delayed US equity data son premium por regulación/licencia de mercado. | Útil para pruebas pequeñas, insuficiente como ingesta amplia gratuita. |
| Stooq | Condiciones comerciales/API y límites por validar. | Fuente candidata para histórico, no asumir cobertura/latencia ni SLA. | Sólo benchmark experimental hasta comprobar términos y consistencia. |

### Documentación oficial consultada
- EODHD: https://eodhd.com/pricing ; https://eodhd.com/help/plans ; https://eodhd.com/financial-apis/api-for-historical-data-and-volumes ; https://eodhd.com/financial-apis/exchanges-api-list-of-tickers-and-trading-hours
- Twelve Data: https://twelvedata.com/pricing ; https://twelvedata.com/docs
- FMP: https://site.financialmodelingprep.com/pricing-plans ; https://site.financialmodelingprep.com/developer/docs
- Massive: https://massive.com/pricing ; https://massive.com/docs/rest/stocks/overview
- Alpaca: https://docs.alpaca.markets/docs/about-market-data-api
- Alpha Vantage: https://www.alphavantage.co/support/
- Finnhub: https://finnhub.io/docs/api
- Stooq: https://stooq.com/

## 3. Licencias: bloqueo crítico para tres usuarios
- EODHD define uso personal como una persona y prohíbe compartir cuenta/API key o mostrar datos a otras personas bajo plan personal. Para varios usuarios/app/dashboard debe solicitarse licencia comercial y describir salidas derivadas.
- Twelve Data diferencia planes individuales y Business. Los individuales no permiten redistribución; display externo y derechos de redistribución requieren tier/add-on/acuerdo. Los derivados deben ser no reversibles.
- Massive: planes individuales son para uso personal, no comercial; redistribución/display a usuarios requiere licencia comercial.
- FMP: términos prohíben redistribuir, mostrar o proporcionar datos y outputs que contengan una parte sustancial de los datos sin autorización expresa.
- Alpaca: verificar por separado feed, tipo de cuenta, exchange subscriber status y derechos de display.
- SEC EDGAR: datos de filings públicos con política de acceso justo; citar la fuente y respetar User-Agent y límites.

La audiencia de tres usuarios hace que una suscripción individual no pueda darse por válida. Solicitar confirmación escrita del uso: grupo privado de tres personas, dashboard autenticado, señales y/o cotizaciones visibles, persistencia, Telegram/email y outputs derivados.

## 4. Noticias y eventos

| Fuente | Acceso / límites publicados | Uso previsto y cautelas |
|---|---|---|
| Marketaux | Free: 100 requests/día, 3 artículos por petición; Basic $24/mes (mensual) o $29 listado según modalidad; Standard $49; Pro $99. Global, 80+ mercados, 5.000+ fuentes, 30+ idiomas según proveedor. | Candidato práctico para ingestión y entidades; entrega snippet y enlaces, no asumir texto completo ni derechos de redistribución. |
| Finnhub | Cuotas/planes por confirmar. | General news, company news, press releases; cobertura de company-news documentada como Norteamérica en OpenAPI. |
| FMP | Free 250 llamadas/día; noticias listadas en planes de pago. | Probar endpoint, universo, timestamps y condiciones de uso. |
| GDELT Project | Datasets declarados gratuitos para uso académico, comercial y gubernamental; APIs DOC/GEO/TV disponibles. | Descubrimiento global y señales de contexto; no sustituye fuente primaria. Citar GDELT; comprobar latencia, límites y estabilidad del endpoint concreto. |
| Comunicados IR, reguladores y bolsas | Variable; muchas fuentes primarias son públicas. | Prioridad para confirmar hechos. Respetar condiciones de cada sitio y no scrapear contenido protegido. |

Fuentes oficiales:
- Marketaux: https://www.marketaux.com/pricing ; https://www.marketaux.com/faq
- GDELT: https://www.gdeltproject.org/about.html ; https://www.gdeltproject.org/data.html
- Finnhub: https://finnhub.io/docs/api
- FMP: https://site.financialmodelingprep.com/developer/docs

## 5. Filings y fuentes primarias
- SEC EDGAR APIs: `https://data.sec.gov/submissions/CIK##########.json` y `https://data.sec.gov/api/xbrl/companyfacts/CIK##########.json`. No requieren API key. Incluyen historial de submissions y datos XBRL de filings. Límite publicado: máximo 10 requests/segundo por usuario; declarar User-Agent identificable. Los filings suelen estar disponibles en sec.gov en 1–3 minutos desde timestamp EDGAR, sujeto a variación.
- Europa: estudiar ESMA/ESEF, registros nacionales y páginas de relaciones con inversores por mercado. No se ha validado una API paneuropea gratuita equivalente a SEC EDGAR.
- Bolsas y reguladores: evaluar comunicados, suspensiones, corporate actions y calendarios por jurisdicción.

Fuentes:
https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data
https://www.sec.gov/search-filings/edgar-application-programming-interfaces
https://www.sec.gov/about/developer-resources

## 6. Protocolo de pruebas prácticas
Para cada proveedor, usar mismo conjunto de instrumentos (p. ej. AAPL, MSFT, NVDA, SAP XETRA, ASML Euronext, SAN BME; ETF USA/EU y BTC/USD, ETH/USD) y mismos intervalos temporales.
1. Resolver símbolos y bolsa/MIC; detectar cobertura real.
2. Consultar EOD de 5 años, intradía de 1 minuto y quote/snapshot.
3. Registrar timestamp de mercado, timestamp de respuesta, latencia, timezone y retraso declarado.
4. Comparar OHLCV con fuente de referencia; investigar discrepancias y ajustes corporativos.
5. Probar activos deslistados, cambios de ticker, splits y dividendos.
6. Medir llamadas consumidas y créditos por endpoint/símbolo.
7. Probar news search, filtros por entidad/idioma, duplicados, timestamps, enlaces y snippets.
8. Verificar persistencia/caché y uso en LLM bajo términos del proveedor.
9. Pedir por escrito licencia para tres usuarios, display autenticado, alertas, históricos y señales derivadas.
10. Guardar respuestas de prueba (sin secretos), fecha, versión de endpoint y script reproducible.

## 7. Coste estimado: escenarios, no presupuesto
- Prototipo individual de datos diarios: potencialmente 0 €/mes con SEC + GDELT + free tiers, pero límites de llamadas y licencias hacen que no equivalga al producto de tres usuarios.
- Mercado global EOD: EODHD desde $19.99/mes como referencia personal publicada; no asumir que permite compartir.
- Datos intradía multi-mercado: EODHD $29.99/mes personal o Twelve Data Pro desde $99/mes según modalidad/mercados; licencia comercial puede elevar el coste.
- Noticias: Marketaux Free o Basic $24/mes mensual.
- FMP Starter desde $19/mes anual, pero global completo sólo Ultimate $99/mes anual en página consultada.
- Infraestructura, email, hosting, base de datos y licencias comerciales de exchange aún no presupuestados.

**Conclusión provisional:** el coste de API personal no es el coste de un servicio para tres usuarios. No hay todavía un stack que pueda declararse viable y licenciado a 0–30 €/mes.

## 8. Pendientes antes de seleccionar
- Cotizaciones comerciales/licencias para tres usuarios.
- Cobertura europea por bolsa y ETF.
- Frescura real y uso de endpoints intradía.
- Licencia de datos derivados y visualización.
- Retención y backtesting histórico.
- Fuentes de noticias completas y condiciones de reutilización.
- Pruebas con credenciales de prueba y dataset común.


---

## 9. Auditoría de licencias para el caso real (24-11-2026)

### 9.1 Caso de uso que debe autorizarse

Tres familiares adultos, personas físicas y de confianza, sin empresa, clientes, cobro ni ánimo de lucro. Un backend centralizado consulta los proveedores y alimenta un dashboard web autenticado al que acceden los tres con usuarios propios. Se pretende mostrar cotizaciones e históricos, gráficos e indicadores; publicar señales comunes y estadísticas de backtesting; conservar datos para reproducibilidad; enviar alertas a los tres por Telegram y resúmenes por email; y procesar noticias/datos con IA/LLM.

**No es equivalente a tres usos personales independientes.** Si una persona obtiene los datos y los presenta, envía o genera señales para las otras dos, hay acceso de terceros/redistribución según varias políticas expresas. El carácter familiar, gratuito, privado, autenticado o sin ánimo de lucro no crea por sí mismo una excepción. Las licencias de los exchanges pueden imponer obligaciones adicionales y prevalecer sobre la licencia del agregador.

Leyenda: **No permitido en plan personal** = la documentación lo excluye expresamente; **Permitido sólo para uno** = se admite para el titular, no para compartir; **Condicionado/ambiguo** = requiere respuesta escrita y/o licencia de mercado; **No verificado** = no se ha encontrado evidencia oficial suficiente. Esta matriz no es dictamen jurídico.

### 9.2 Matriz por proveedor — uso compartido y derechos

| Proveedor | Tres usuarios / dashboard | Cotizaciones e históricos compartidos | Derivados, señales y backtesting | Almacenamiento histórico | Telegram/email | IA/LLM | Resultado para el caso |
|---|---|---|---|---|---|---|---|
| **EODHD** | **No permitido en personal**: un usuario; excluye familia/grupos y apps para otros, aunque sean privadas, gratuitas o autenticadas. | No permitido en personal, incluso gráficas, informes o capturas. | Cálculos, indicadores, señales y backtests sí para uso exclusivo del titular; compartirlos requiere evaluación/licencia. | Sí para el titular: datos descargados, bases, normalizados y backups; conservación después de cancelar permitida. | Enviar datos/resultados a familiares cambia el uso y no está cubierto. | Sí con ChatGPT/Claude del titular para análisis privado; no compartir datos ni resultados ni crear bot/servicio para grupo. | Descartar plan personal. Preguntar por licencia comercial/grupal concreta. |
| **Twelve Data** | Planes individuales descritos como personales/internos; no autorizan redistribución ni display comercial a terceros. «Authorized Users» y uso interno no resuelven expresamente tres familiares sin entidad. | Display/redistribución requiere tier, add-on o acuerdo; fuera de EE. UU. hay aprobaciones/licencias adicionales. | Señales/indicadores derivados permitidos si no reconstruyen el dato original; el uso compartido de los resultados debe quedar autorizado. | Retención limitada por tier, add-ons y proveedor subyacente; al terminar, borrar datos en 30 días según términos consultados. | No asumir que una alerta a otros dos es «internal use»; pedir autorización expresa. | Pro plan menciona asistentes IA internos; no confirma envío a LLM externo ni salidas compartidas. | Candidato sólo si cotiza por escrito acceso privado de 3 personas, datos EU y derivados. |
| **FMP** | **No permitido en plan individual**: licencia sólo para beneficio propio; prohíbe mostrar, distribuir o permitir acceso a otras personas. | No permitido; incluye datos de mercado y outputs que contengan una parte sustancial de los datos. | Prohíbe proporcionar análisis, señales, recomendaciones o resultados derivados a otros, incluso gratis. | No crear archivo/base sustitutiva; retención/caché de grandes conjuntos o outputs sustanciales restringida. | No cubierto si los destinatarios son los otros familiares. | Política permite IA para análisis personal individual; prohíbe que IA genere beneficio, servicio o output para otra persona. También prohíbe entrenamiento/mejora de modelos con los datos. | Descartar plan individual. Solicitar contrato comercial/enterprise para 3 usuarios y aclarar IA. |
| **Massive (antes Polygon)** | **No permitido en individual**: sólo uso personal; prohíbe compartir información o crear servicios para otros. | No permitido; mostrar datos a usuarios de una app/dashboard se considera redistribución. | Sólo conservar análisis propios que no contengan ni permitan reconstruir/sustituir los datos; señales compartidas requieren acuerdo. | Durante licencia, sí; al terminar o perder derecho, borrar datos y cachés en 30 días. Mantener resultados propios no reconstruibles. | No autorizado en plan individual si expone información/resultados a terceros. | Herramientas externas pueden procesar sólo en nombre del titular, dentro de sus derechos; no usar datos para fines propios ni hacerlos accesibles a otros. Entrenamiento IA/ML prohibido salvo permiso expreso y derechos de proveedores terceros. | Descartar plan individual. Consultar licencia Business y derechos de exchanges. |
| **Alpaca** | No aprobado. Términos de market data exigen acuerdos de suscriptor y prohíben reproducción/distribución/explotación sin consentimiento escrito. | Depende del feed y del acuerdo de datos de mercado; SIP y exchanges requieren acuerdos/clasificación. | No hay permiso general confirmado para señales/derivados compartidos; solicitar autorización. | No se ha verificado un derecho general de archivo/backtesting compartido. | No se ha verificado permiso para distribuir datos por canales externos. | No se ha localizado cláusula suficiente sobre LLM; no asumir permiso. | Sandbox IEX: documentación histórica indica redistribución para pruebas, no asumir que habilita producción. Producción requiere tratar con ventas/exchanges. |
| **Finnhub** | **No permitido sin aprobación escrita**: todos los planes publicados son personales salvo indicación expresa; plan personal no puede usarse por una empresa ni internamente sin permiso. | Prohíbe redistribuir o compartir acceso a datos con terceros sin autorización escrita. | Prohíbe expresamente compartir derivados de datos con terceros sin autorización escrita. | Exige borrar todos los datos cuando termina la suscripción. | Compartir alertas con datos/derivados a familiares necesita aprobación escrita. | No se ha encontrado permiso específico para IA; cláusula de derivados y terceros hace imprescindible consultarlo. | Descartar plan personal salvo aprobación escrita. |
| **Alpha Vantage** | Licencia de plataforma personal/no comercial; considera comercial proporcionar información directa o indirectamente a otras personas, aunque sea fuera de la industria de valores. | No se encuentra autorización para display/redistribución a otros. | Investigación, análisis y testing individuales parecen uso personal; compartir señales/resultados no queda autorizado. | No hay política clara de retención histórica en términos consultados. | No autorizado por el texto general para acceso indirecto de terceros. | No se encontró política específica; tratar como no autorizado hasta confirmación. | No sirve el plan personal para el dashboard compartido sin acuerdo escrito. |
| **Stooq** | **No verificado**: no se ha localizado una licencia/API oficial suficientemente clara. | Desconocido. | Desconocido. | Desconocido. | Desconocido. | Desconocido. | No usar en producción ni asumir que gratuito equivale a libre reutilización. Solicitar términos escritos y origen/licencias de datos. |

**Lecturas oficiales determinantes:**

- EODHD — uso personal: https://eodhd.com/help/personal-use (en particular, uso individual, familia, dashboards, derivados y outputs compartidos); almacenamiento: https://eodhd.com/help/storage ; IA/cloud: https://eodhd.com/help/ai-tools . Las FAQ son explícitas: incluso un dashboard privado con usuarios registrados y sin ánimo de lucro no es uso personal; backtests y derivados se conservan sólo si son del titular y no se comparten.
- Twelve Data — términos: https://twelvedata.com/terms ; matriz de uso personal/comercial (22-10-2026): https://support.twelvedata.com/en/articles/5332349-commercial-and-personal-usage . Distingue display, redistribución, derivados no reversibles, uso interno y licencias de exchange.
- FMP — términos efectivos 17-11-2026: https://site.financialmodelingprep.com/terms-of-service . Incorporan Acceptable Data Use Policy, AI Use Policy y Market Data Terms; prohibición de compartir datos y derivados con terceros y permiso de IA limitado al análisis individual.
- Massive — términos individuales y de datos de mercado, actualizados 03-11-2026: https://massive.com/legal/individuals-terms-of-service ; https://massive.com/legal/market-data-terms-of-service ; explicación de redistribución: https://massive.com/knowledge-base/article/how-can-i-redistribute-massives-market-data . Incluyen almacenamiento y borrado en 30 días al terminar la licencia, resultados no reconstruibles e IA sólo como procesador por cuenta del usuario.
- Alpaca — acuerdos y disclosures: https://alpaca.markets/disclosures ; términos: https://files.alpaca.markets/disclosures/library/TermsAndConditions.pdf ; diferencia de feeds: https://alpaca.markets/support/data-provider-alpaca . Documentación del sandbox: https://docs.alpaca.markets/docs/about-market-data-api (la excepción de redistribución indicada para sandbox no se debe extrapolar a producción).
- Finnhub — términos oficiales: https://finnhub.io/terms-of-service ; pricing: https://finnhub.io/pricing . Los términos prohíben compartir datos o derivados sin aprobación escrita y obligan a borrar los datos al finalizar suscripción.
- Alpha Vantage — términos oficiales: https://www.alphavantage.co/terms_of_service/ ; FAQ/cuotas: https://www.alphavantage.co/support/ . Define como comercial el uso que permite a otros acceder directa o indirectamente a la información.
- Stooq — https://stooq.com/ . No se ha encontrado una licencia oficial clara que conceda los derechos necesarios; la inaccesibilidad/ausencia de términos legibles no equivale a permiso.

### 9.3 Noticias y eventos: derechos distintos de los datos de mercado

| Fuente | Evidencia y alcance | Decisión provisional |
|---|---|---|
| **GDELT** | Términos oficiales permiten uso y redistribución ilimitados, también comercial, sin coste, con cita y enlace al proyecto: https://www.gdeltproject.org/about.html . Datos descargables y documentación: https://www.gdeltproject.org/data.html . | Fuente preferente para metadatos/eventos, temas, tono y URLs. La autorización sobre datasets GDELT **no concede derechos sobre el texto completo, imágenes o contenido de las noticias originales**. Guardar metadatos propios y enlazar a la fuente; evitar almacenar/republicar artículos completos. |
| **Marketaux** | API devuelve título, descripción, snippet, URL, imagen, idioma, fecha y fuente: https://www.marketaux.com/documentation . FAQ indica que sólo proporciona snippet breve y enlace: https://www.marketaux.com/faq . TOS web (10-01-2021) limita el contenido del sitio a uso personal/no comercial y prohíbe acceso automatizado al sitio: https://www.marketaux.com/tos . No queda suficientemente descrita la licencia de API para un dashboard privado compartido. | No asumir que el plan API permite redistribuir snippets, imágenes o contenido a tres usuarios. Consultar licencia API, uso automatizado, almacenamiento y derechos de derivados/LLM. |
| **Finnhub / FMP** | Sus restricciones generales de datos y derivados aplican también a endpoints de noticias/datos de terceros; además pueden existir derechos de editor/licenciante. | No aprobar por el mero hecho de que el endpoint esté disponible. Exigir confirmación por tipo de contenido y jurisdicción. |
| **Comunicados IR, reguladores, bolsas** | Fuente primaria, pero cada documento/sitio conserva sus propios términos, copyright, restricciones de scraping y límites. SEC EDGAR publica APIs y fair-access policy: https://www.sec.gov/search-filings/edgar-application-programming-interfaces y https://www.sec.gov/about/developer-resources . | Priorizar hechos y metadatos; respetar condiciones de cada fuente y no republicar contenido protegido sin licencia. |

### 9.4 Distinciones que no deben mezclarse

- **Personal / non-professional:** clasificación del suscriptor (persona física y uso propio); no significa permiso para compartir con familiares.
- **No comercial / gratuito:** describe propósito o ausencia de ingresos; no elimina derechos de exchanges ni prohibiciones de display/redistribución.
- **Internal use:** término contractual; no asumir que incluye tres personas sin una entidad o que permite una app familiar. Preguntar quién puede ser «Authorized User» y si se necesita cuenta por usuario.
- **Display:** que el dashboard esté autenticado no evita que el dato se muestre a terceros.
- **Redistribution:** puede incluir cotizaciones, históricos, gráficos, alertas, informes, screenshots y datos enviados por mensajería.
- **Derived data:** indicadores, scores, rankings, señales y backtests sólo quedan fuera de redistribución cuando el contrato lo permite y no revelan, permiten reconstruir ni sustituyen los datos de origen. Las reglas difieren por proveedor.
- **Non-display use:** cálculo automatizado/backtesting/IA puede tener licencia propia aunque nadie vea la cotización.
- **Storage:** poder descargar/guardar para uso propio no autoriza compartir el archivo; las políticas de retención y borrado al cancelar difieren.
- **IA/LLM:** distinguir inferencia puntual, uso de una API de modelo, retención de prompts, entrenamiento y publicación de outputs. Que el proveedor de datos permita usar ChatGPT para análisis personal no permite un asistente para tres usuarios. El contrato del proveedor LLM también debe impedir entrenamiento/retención no deseados cuando corresponda.
- **Alertas:** enviar un mensaje con precio, variación, gráfico, resumen o señal a otros familiares también es una forma de mostrar/redistribuir información; no sólo importa el dashboard.

### 9.5 Consultas escritas preparadas (NO enviadas)

Enviar desde el canal oficial de ventas/licencias, sin adjuntar claves ni datasets. Pedir respuesta que identifique el plan, coste, derechos, fuentes de exchange y cláusulas aplicables. No aceptar una respuesta comercial genérica como sustituto de la autorización contractual.

**Plantilla común (adaptar a cada proveedor):**

> Subject: Written licensing clarification — private dashboard for three family members in Spain
>
> We are three adult family members (three natural persons), acting privately and without any company, clients, fees, subscriptions, advertising, commercial activity or profit motive. We are considering one centrally operated, password-protected web dashboard, with three named individual logins and access restricted to these three people. One backend would retrieve data through one API integration; the three users would not receive API credentials.
>
> Please confirm in writing whether the proposed use is permitted under any personal/non-professional plan or requires a business/commercial/team licence, even though there is no legal entity or commercial purpose.
>
> Please answer separately for:
> 1. Displaying real-time, delayed and end-of-day quotes, OHLCV history, charts and fundamentals to all three users.
> 2. Central caching/storage of raw and adjusted data, local database, backups, long-term retention, and use of historical data for backtesting after subscription cancellation.
> 3. Calculated indicators, aggregates, scores, rankings, entry/exit levels, proprietary buy/avoid signals, backtest statistics and performance reports. Which outputs are considered derived data, and what non-reconstruction threshold applies?
> 4. Sending alerts containing prices, percentage changes, charts, summaries or signals to the same three users via a private Telegram group and email.
> 5. Sending data/news metadata/snippets to an external LLM/API strictly for extraction, classification, entity resolution and summarisation. Please specify whether inference is permitted, whether prompts/outputs may be retained, and whether model training is prohibited/allowed.
> 6. Whether the three users must each register, sign exchange subscriber declarations, pay separate user/display fees or be classified as professional/non-professional. Please identify every underlying exchange/data licensor and any pass-through terms.
> 7. Whether the rights survive termination for historical raw data and derived outputs, and what must be deleted and when.
>
> Please provide the exact plan/add-ons, all-in monthly and annual price, per-user/exchange fees, applicable market-data agreements, and the contractual clause or written addendum authorising this exact three-person use. A response that only confirms “non-commercial use” would not resolve our question.

**Preguntas específicas:**
- **EODHD** (sales@eodhistoricaldata.com): su FAQ excluye expresamente compartir con familiares y un dashboard para otros. Preguntar por licencia comercial/grupal para 3 personas físicas, sin entidad, y si los outputs de señales pueden compartirse. No pedir una excepción informal al plan personal.
- **Twelve Data** (support@twelvedata.com / ventas): aclarar si familiares son «Authorized Users» o terceros; tier mínimo, Redistribution Rights Add-On, precio para datos europeos y permisos separados por bolsa; derecho de alertas y LLM.
- **FMP** (info@financialmodelingprep.com): solicitar acuerdo enterprise que derogue expresamente las prohibiciones de distribución de señales y display de Market Data; aclarar AI Use Policy, datos de terceros y conservación.
- **Massive** (support@massive.com / sales): pedir Business plan y autorización de display a tres usuarios; especificar outputs derivados, retención/backtesting, canales externos, procesamiento LLM y licencias de cada exchange.
- **Alpaca** (sales/contacto de market data): preguntar por feed de producción y acuerdos SIP/CTA/UTP, display a tres personas, subscriber reporting, derivados, retención y uso de noticias/IA. No extrapolar la excepción de sandbox.
- **Finnhub** (support@finnhub.io): pedir autorización escrita expresa para datos y derivados compartidos con dos familiares, notificaciones, archivo histórico y LLM; confirmar borrado al cancelar y precio.
- **Alpha Vantage** (premium@alphavantage.co): solicitar acuerdo escrito que permita el acceso indirecto de dos personas más y display de datos/derivados; confirmar derechos de almacenamiento, alertas y LLM.
- **Stooq**: localizar contacto oficial válido y pedir términos/licencia de API, origen de los datos, redistribución/display, histórico y uso de derivados/IA antes de cualquier consumo automatizado.
- **Marketaux** (contacto oficial del sitio): pedir licencia específica de API para uso automatizado y display de títulos/descripciones/snippets/URLs a tres usuarios, almacenamiento, resúmenes derivados y procesamiento LLM.

### 9.6 Conclusión y shortlist del escenario anterior de tres usuarios (SUPERADA)

> **Histórico, no vigente.** La conclusión de esta sección corresponde al escenario de tres familiares y queda sustituida por la sección 10, tras la decisión del 24-11-2026 de usar Market Radar exclusivamente con un usuario.


1. **No hay proveedor de mercado validado para el dashboard compartido de tres personas bajo una licencia personal.** EODHD, FMP, Massive y Finnhub lo excluyen expresamente; Alpha Vantage no permite el acceso indirecto de otros; Alpaca requiere más validación; Twelve Data es el candidato más interesante para negociar derechos de display/derivados, pero no hay autorización confirmada.
2. **EODHD destaca para investigación privada individual** (históricos, backtesting, derivados conservables y uso personal con LLM), pero su FAQ hace inviable trasladar ese plan a los tres.
3. **Massive y FMP tienen políticas recientes y explícitas** sobre terceros, IA, derivados y retención; no deben evaluarse sólo por precio/API.
4. **GDELT sí ofrece una base reutilizable** para metadatos/eventos con atribución, pero no libera derechos de artículos subyacentes.
5. **Marketaux queda bloqueado por falta de licencia API suficientemente clara** para la distribución a tres personas.
6. La solución podría ser una licencia de display de proveedor, tres suscripciones personales independientes sin compartir datos (no resuelve señales comunes) o rediseñar el producto para que sólo una persona vea los datos y los demás reciban contenido que el proveedor autorice expresamente. No asumir que la tercera opción es válida sin autorización.
7. No se debe estimar el coste final usando precios de planes personales: pedir precio total para tres usuarios y derechos de exchange incluidos.

**Estado:** investigación documental reforzada, no asesoramiento jurídico. Las páginas oficiales reflejan términos consultados el 24-11-2026; deben releerse antes de contratar. Ninguna consulta ha sido enviada y ningún proveedor está aprobado.


---

## 10. Cambio de alcance: uso estrictamente individual (24-11-2026)

El usuario ha decidido que Market Radar será para **uso privado de una sola persona: el propio usuario**. Se abandona el requisito de tres familiares, el dashboard multiusuario y cualquier acceso/redistribución a familiares. Esta decisión sustituye el supuesto de tres usuarios de las secciones 9.1–9.6 para la selección de licencias; se conserva esa auditoría como histórico y evidencia de por qué se descartó el escenario compartido.

### 10.1 Alcance de licencia actualizado

- Un único titular, persona física, que consulta el dashboard autenticado.
- No habrá otros usuarios, cuentas familiares, clientes, invitados ni acceso compartido.
- Datos de mercado e históricos se consultan y almacenan para análisis propio, indicadores, señales y backtesting del titular, sujeto a las condiciones concretas del proveedor.
- Alertas Telegram y email se enviarán únicamente al titular. La entrega a plataformas externas sigue sujeta a las condiciones del proveedor de datos, del canal y del servicio de mensajería.
- Procesamiento IA/LLM sólo como herramienta de análisis del titular; comprobar las condiciones sobre proveedores externos, retención de prompts, entrenamiento y transferencia de datos.
- No se compartirán cotizaciones, históricos, gráficos, señales, informes ni outputs derivados con familiares ni terceros. Tampoco se publicarán.
- No se compartirán credenciales/API keys.

### 10.2 Consecuencias para la evaluación

1. EODHD personal pasa a ser un candidato especialmente relevante: su documentación de uso personal permite análisis, indicadores, backtesting y uso privado con IA del titular, sujeto a sus límites y sin compartir resultados.
2. Massive, FMP, Finnhub y Alpha Vantage deben reevaluarse desde sus condiciones de uso individual; las prohibiciones de redistribución dejan de ser un bloqueo si no hay terceros, pero permanecen restricciones de IA, almacenamiento, retención y outputs.
3. Twelve Data debe evaluarse para uso individual/internal use y derivados; no hace falta negociar display multiusuario, pero sí confirmar el derecho de uso personal y las restricciones de sus fuentes subyacentes.
4. Alpaca debe evaluarse como feed personal de producción, diferenciando IEX/SIP, clasificación del suscriptor y términos de exchange.
5. Stooq sigue sin aprobarse hasta encontrar condiciones oficiales claras.
6. GDELT sigue siendo candidato para metadatos de eventos con atribución; Marketaux requiere comprobar licencia API, aunque no exista display a terceros.
7. **Uso individual no equivale a permiso ilimitado**: respetar cuotas, retención, almacenamiento, IA, límites de descarga, no redistribución y condiciones de exchanges.
8. Los precios de planes personales vuelven a ser una referencia útil, pero no se aprueba ningún plan hasta comparar cobertura, frescura, histórico y coste con el universo real.

### 10.3 Matriz de decisión a rehacer

La siguiente iteración debe puntuar proveedores para este escenario individual, no para tres usuarios. Separar:
- uso personal del dashboard por el titular;
- ingesta/caché e histórico local;
- indicadores, señales y backtesting no compartidos;
- alertas dirigidas sólo al titular;
- procesamiento IA/LLM como herramienta personal;
- retención y derechos al cancelar;
- restricciones de exchange, mercado y feed.

No enviar las consultas preparadas para licencias de tres usuarios: quedan obsoletas para el alcance vigente. Sólo consultar al proveedor si la documentación pública no resuelve una cláusula material.


---

## 11. Reevaluación para uso individual y estrategia gratuita-first (24-11-2026)

**Prioridad confirmada por el usuario:** coste inicial de **0 €**. Durante el prototipo y la primera puesta en marcha se buscarán exclusivamente fuentes y servicios gratuitos. No contratar planes ni iniciar pruebas que consuman cuotas/credenciales sin autorización expresa. Los planes de pago sólo se reconsiderarán cuando el sistema gratuito esté funcionando y existan limitaciones medidas que justifiquen el gasto.

Esta sección y las conclusiones siguientes sustituyen cualquier shortlist o coste orientado al escenario de tres usuarios. Las secciones 9.1–9.6 se conservan únicamente como histórico.

### 11.1 Hallazgos gratuitos verificados en documentación oficial

| Fuente | Acceso gratuito publicado | Utilidad real y límites | Estado para el proyecto |
|---|---|---|---|
| **EODHD** | 20 llamadas/día; un año de histórico EOD. Demo pública con histórico completo para un conjunto pequeño de símbolos. | Multi-activo y multi-mercado en catálogo, pero free insuficiente para ingesta amplia; confirmar cobertura efectiva por símbolo. Plan personal documenta uso propio y análisis, pero verificar almacenamiento, IA y retención por separado. | Candidato para evaluar con demo y una prueba pequeña autorizada; no base única del sistema. |
| **Twelve Data Basic** | 8 créditos/minuto y 800/día; 8 créditos WebSocket de prueba. | Datos en tiempo real para acciones/ETF USA, FX y cripto; no incluye el catálogo global de EOD/Europa del plan Grow ni datos europeos en tiempo real del Pro. Endpoints tienen pesos distintos por símbolo. | Útil para prototipo limitado USA/FX/cripto; cobertura europea gratuita insuficiente. |
| **FMP Basic** | 250 llamadas/día; datos USA; cinco años históricos de acciones; endpoints premium excluidos. | Puede aportar EOD y fundamentales básicos USA. Términos vigentes limitan a uso personal y restringen acumulación/almacenamiento que cree un archivo sustitutivo; hay que comprobar endpoint y retención permitidos. | Candidato para fundamentals/EOD USA, sujeto a revisión de cada endpoint y política de almacenamiento. |
| **Massive Stocks Basic** | 5 llamadas/minuto; dos años históricos; datos EOD y cobertura de acciones USA publicada como 100%. | Acceso personal individual. Términos de mercado permiten descargar/almacenar para uso propio durante la licencia; al terminar, borrar datos y cachés en un máximo de 30 días. IA/servicios externos sólo como procesadores por cuenta del titular; entrenamiento prohibido salvo permiso. | Candidato experimental USA EOD, muy limitado por cuota; no apto como fuente única. |
| **Alpaca Basic** | Gratis; acciones/ETF USA; IEX en tiempo real; histórico desde 2016, pero la API free limita la consulta al tramo reciente (últimos 15 minutos, según tabla oficial); 200 llamadas/minuto. | IEX no representa el volumen consolidado SIP/CTA/UTP. No cubre Europa. | Útil para feed USA en tiempo real de alcance IEX, no como referencia de mercado consolidado ni para histórico libre amplio. |
| **Alpha Vantage** | 25 llamadas/día para la mayoría de datasets. | Datos USA en tiempo real y retrasados 15 minutos son premium por licencias de mercado. Excepción de volumen ilimitado sólo para proyectos open-source/educativos verificados; no asumir que un proyecto privado cumple. | Fuente secundaria para consultas puntuales, no ingesta operativa. |
| **Finnhub** | La cuota y los derechos concretos del plan gratuito no han quedado suficientemente verificados en esta revisión. | La documentación ofrece endpoints de mercado, fundamentals y noticias, pero no se da por supuesto que todos estén disponibles en free ni que permitan almacenamiento/LLM. | Pendiente de verificación; no incluir aún en shortlist gratuito. |
| **Stooq** | Acceso web a datos históricos; no se ha verificado una API gratuita estable ni licencia clara para automatización/almacenamiento. | No asumir que la disponibilidad pública equivale a permiso para extracción automatizada o reutilización. | Sólo contraste manual/experimental hasta aclarar licencia y API. |
| **SEC EDGAR** | APIs públicas sin API key; límite fair-access de 10 solicitudes/segundo y obligación de uso responsable/User-Agent. | Filings, submissions y XBRL de emisores obligados a reportar en EE. UU.; no es un proveedor de cotizaciones ni cubre Europa. | Fuente primaria prioritaria y gratuita para fundamentales/eventos USA. |
| **GDELT** | Datasets/APIs abiertos y gratuitos; los datasets se pueden reutilizar y redistribuir con cita y enlace al proyecto. GDELT 2.0 actualiza sus streams principales cada 15 minutos. | Metadatos/eventos y descubrimiento global; no concede derechos sobre artículos originales enlazados. Volumen y ruido exigen filtrado. | Candidato fuerte para descubrimiento de eventos y contexto, no sustituto de fuente primaria. |
| **Marketaux Free** | 100 solicitudes/día y hasta 3 artículos por solicitud; devuelve snippets y enlaces. | Cobertura global anunciada; no se ha resuelto con suficiente claridad la licencia de almacenamiento, automatización y uso de snippets con LLM. | Candidato condicionado a revisión de términos antes de usarlo en producción. |

### 11.2 Lectura crítica: no existe todavía una solución gratuita completa

- **EE. UU.**: hay varias opciones gratuitas para EOD, fundamentals/filings y un feed IEX; cada una tiene límites distintos. SEC EDGAR + GDELT son los componentes gratuitos con derechos públicos más claros para filings y metadatos de eventos.
- **Europa**: no se ha identificado una fuente gratuita única, con cobertura amplia, histórico de cinco años, API automatizable y derechos claros de uso personal. La cobertura europea es el principal hueco del stack gratuito.
- **Intradía**: los tiers gratuitos son muy limitados o no ofrecen una visión consolidada. No presentar IEX como mercado USA completo ni usar datos retrasados como si fueran ejecutables.
- **Histórico**: EODHD Free sólo un año; Massive Basic dos años; FMP Basic cinco años USA según la página oficial. Ninguno resuelve por sí solo cinco años globales USA+Europa+ETF+cripto.
- **Fundamentales**: SEC EDGAR es valioso para emisores USA; FMP Free puede complementar, con restricciones de endpoints y almacenamiento. Para Europa habrá que acudir a informes corporativos y fuentes regulatorias por emisor/país, cuya automatización debe revisarse.
- **Noticias**: GDELT es la base abierta más clara para metadatos; Marketaux añade una API sencilla pero queda condicionado por sus términos y límites.

### 11.3 Restricciones contractuales relevantes identificadas

- **FMP**: los términos individuales publicados prohíben acumular datos mediante API en volúmenes/frecuencias que excedan el plan o crear un archivo/base de datos sustitutivo. No diseñar una descarga masiva histórica o caché permanente sin aclarar el alcance permitido.
- **Massive**: los términos individuales y de market data aplican también al acceso gratuito. Permiten análisis personal y almacenamiento de la información licenciada, pero al acabar el derecho de acceso exigen detener el uso y borrar datos/cachés en un máximo de 30 días. Los análisis propios no reconstruibles pueden conservarse. No entrenar modelos IA/ML con la información salvo permiso expreso.
- **Twelve Data**: Basic se limita a uso interno no-display y tiene cuotas muy bajas. Las condiciones de uso personal permiten herramientas internas y derivados no reversibles, pero el acceso efectivo a mercados depende del tier y de licencias de exchange.
- **EODHD**: 20 llamadas diarias y un año EOD en free; demo sirve para evaluar un conjunto pequeño sin consumir la cuota propia. No extrapolar la demo a cobertura universal ni a producción.
- **Alpaca**: IEX es una fuente parcial, no el SIP consolidado; los derechos del feed y el alcance de datos deben indicarse en la interfaz y en el análisis.
- **Marketaux**: la página de precios/FAQ confirma cuota y snippets, no resuelve por sí sola todos los derechos de almacenamiento, IA y retención.
- **SEC/GDELT**: respetar fair access, atribución y límites; GDELT no otorga derechos sobre el contenido original de los medios.

### 11.4 Fuentes oficiales revisadas el 24-11-2026

- EODHD planes: https://eodhd.com/help/plans ; histórico/free: https://eodhd.com/financial-apis/api-for-historical-data-and-volumes ; límites: https://eodhd.com/help/limits
- Twelve Data precios: https://twelvedata.com/pricing ; uso personal/comercial: https://support.twelvedata.com/en/articles/5332349-commercial-and-personal-usage
- FMP precios: https://site.financialmodelingprep.com/pricing-plans ; FAQ free: https://site.financialmodelingprep.com/faqs ; términos: https://site.financialmodelingprep.com/terms-of-service
- Massive planes: https://massive.com/pricing?product=stocks ; términos individuales: https://massive.com/legal/individuals-terms-of-service ; términos de datos: https://massive.com/legal/market-data-terms-of-service
- Alpaca market data: https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api ; feed: https://alpaca.markets/support/data-provider-alpaca
- Alpha Vantage cuotas/licencias: https://www.alphavantage.co/support/api-key/
- Finnhub: https://finnhub.io/docs/api ; términos: https://finnhub.io/terms-of-service (pendiente de verificación específica de free)
- Stooq: https://stooq.com/ (no se ha localizado licencia/API suficientemente clara)
- SEC fair access: https://www.sec.gov/search-filings/edgar-search-assistance/accessing-edgar-data ; APIs: https://www.sec.gov/about/developer-resources
- GDELT uso: https://www.gdeltproject.org/about.html ; datos/actualización: https://www.gdeltproject.org/data.html
- Marketaux precios: https://www.marketaux.com/pricing ; FAQ: https://www.marketaux.com/faq

### 11.5 Shortlist provisional gratuita

1. **SEC EDGAR + GDELT** como base gratuita de filings y descubrimiento de eventos.
2. **FMP Basic** para evaluar fundamentals/EOD USA, con almacenamiento restringido y sólo endpoints incluidos.
3. **Alpaca Basic** para evaluar datos USA IEX en tiempo real, dejando clara su representatividad limitada.
4. **EODHD Free/demo** para evaluar cobertura multi-activo y calidad EOD en un universo reducido.
5. **Twelve Data Basic** como alternativa de prototipo de baja frecuencia para USA/FX/cripto.
6. **Marketaux Free** sólo tras resolver términos de almacenamiento/LLM; **Finnhub y Stooq** quedan pendientes.

Esta shortlist no implica aprobación contractual ni técnica. No se han creado cuentas, usado credenciales, ejecutado llamadas con cuotas ni contratado servicios. La siguiente fase es concretar un universo pequeño de símbolos y una frecuencia de actualización que quepa en las cuotas gratuitas, y luego solicitar autorización antes de ejecutar pruebas reproducibles.


## 12. Universo de prueba y frecuencia para la v1

## Universo inicial de seguimiento — v1 (24-11-2026)

El usuario confirma incluir obligatoriamente NVIDIA, Microsoft y Meta. Se propone el siguiente universo de 12 instrumentos para validar cobertura y diseñar el radar; **no son recomendaciones de compra ni una cartera objetivo**:

| # | Instrumento | Símbolo de referencia | Mercado / función |
|---:|---|---|---|
| 1 | NVIDIA | NVDA | EE. UU.; semiconductores/IA |
| 2 | Microsoft | MSFT | EE. UU.; software/cloud |
| 3 | Meta Platforms | META | EE. UU.; plataformas/publicidad/IA |
| 4 | Amazon | AMZN | EE. UU.; comercio/cloud |
| 5 | Core Natural Resources | CNR | EE. UU.; carbón térmico y metalúrgico; seguimiento de alto riesgo cíclico |
| 6 | ASML | ASML (Euronext Amsterdam) | Europa; semiconductores/equipamiento |
| 7 | SAP | SAP (Xetra) | Europa; software empresarial |
| 8 | Banco Santander | SAN (BME Madrid) | Europa; banca |
| 9 | SPDR S&P 500 ETF Trust | SPY | ETF USA; benchmark de grandes compañías estadounidenses |
| 10 | Vanguard FTSE All-World UCITS ETF | VWCE (Xetra) | ETF UCITS global; benchmark diversificado |
| 11 | Bitcoin | BTC/USD | Cripto |
| 12 | Ethereum | ETH/USD | Cripto |

Los símbolos exactos por proveedor pueden variar; resolver ticker, MIC/bolsa, moneda y tipo de instrumento antes de comparar datos. No confundir el ticker estadounidense CNR con otros instrumentos homónimos.

### Criterio sobre Core Natural Resources (CNR)
CNR se incluye para vigilarla, no como componente «core» ni como apuesta de largo plazo aprobada. Es una compañía expuesta a carbón térmico y metalúrgico, precios de materias primas, demanda de acero/energía, regulación climática, riesgos operativos mineros, transporte, deuda y transición energética. La empresa también explora líneas nuevas (incluidas tierras raras), pero no deben valorarse como negocio consolidado sin evidencia de ingresos, márgenes y escala. Su 10-Q y comunicaciones de 2026 enumeran expresamente volatilidad de precios, demanda, regulación, operaciones, reservas y riesgos de integración. El radar deberá tratarla como caso cíclico/especial y exigir margen de seguridad, balance, generación de caja a través del ciclo y valoración conservadora antes de emitir una señal positiva.

Fuente primaria: SEC, 10-Q de Core Natural Resources para el trimestre finalizado el 30-09-2026: https://www.sec.gov/Archives/edgar/data/1710366/000171036626000068/cnr-20260930.htm ; resultados Q3 2026: https://www.sec.gov/Archives/edgar/data/1710366/000171036626000067/cnrq32026er-exhibit991.htm

### Cadencia operativa v1
- No se exige intradía ni streaming/WebSocket.
- Una ejecución diaria tras el cierre de los mercados correspondientes actualizará precios EOD, fundamentals/noticias disponibles y reglas.
- Segunda ejecución opcional sólo para novedades materiales o alertas de riesgo; no generar mensajes si no cambia la evaluación.
- Para mercados USA y Europa, respetar horarios, festivos y zonas horarias. Cripto opera 24/7, pero la señal diaria debe usar un corte horario definido y consistente.
- Las alertas serán para el titular, máximo orientativo de 1–2 resúmenes al día, con prioridad a cambios de tesis, resultados, eventos relevantes o niveles de entrada/salida. No prometer datos en tiempo real.
- Si una fuente gratuita no aporta precio fresco o histórico suficiente, etiquetar la carencia y abstenerse; nunca presentar dato retrasado como cotización ejecutable.

**Implicación para proveedores gratuitos:** la comparación debe cubrir los 12 instrumentos con una sola actualización EOD diaria, no streaming. Medir número de llamadas/créditos por símbolo, resolución de identificadores y cobertura histórica real. Para la segunda ejecución, preferir sólo fuentes de eventos/noticias y no volver a descargar todo el histórico. No ejecutar estas llamadas hasta autorización expresa.


---

## 13. Matriz documental de cobertura y consumo EOD — 24-11-2026

**Alcance de esta revisión:** documentación pública oficial; no se han ejecutado llamadas API, usado credenciales, creado cuentas ni consumido cuotas. Las cifras son límites publicados y estimaciones teóricas, no resultados de pruebas. Ningún proveedor queda aprobado.

### 13.1 Universo de prueba actualizado

Se sustituye CNR por **Johnson & Johnson (JNJ)**. El objetivo es incorporar salud como sector defensivo y evitar que el único ejemplo no tecnológico sea una minera de carbón de alto riesgo cíclico. CNR no queda descartada para siempre: simplemente deja de ser necesaria en esta primera validación.

| # | Instrumento | Símbolo de referencia | Mercado / sector |
|---:|---|---|---|
| 1 | NVIDIA | NVDA | Nasdaq / semiconductores |
| 2 | Microsoft | MSFT | Nasdaq / software y cloud |
| 3 | Meta Platforms | META | Nasdaq / plataformas y publicidad |
| 4 | Amazon | AMZN | Nasdaq / comercio y cloud |
| 5 | Johnson & Johnson | JNJ | NYSE / salud |
| 6 | ASML | ASML | Euronext Amsterdam / semiconductores |
| 7 | SAP | SAP | Xetra / software empresarial |
| 8 | Banco Santander | SAN | BME Madrid / banca |
| 9 | SPDR S&P 500 ETF Trust | SPY | NYSE Arca / ETF USA |
| 10 | Vanguard FTSE All-World UCITS ETF | VWCE | Xetra / ETF global |
| 11 | Bitcoin | BTC/USD | Cripto |
| 12 | Ethereum | ETH/USD | Cripto |

Este universo sirve para probar cobertura, no representa una cartera diversificada ni una recomendación de compra. Sigue teniendo bastante exposición indirecta a tecnología por las cuatro acciones estadounidenses y los dos ETF.

### 13.2 Identificadores de referencia

Los siguientes símbolos son una primera normalización, no un contrato universal entre proveedores. Los sufijos dependen de cada API.

| Activo | EODHD (formato candidato) | MIC / plaza de referencia | Moneda |
|---|---|---|---|
| NVDA | NVDA.US | XNAS | USD |
| MSFT | MSFT.US | XNAS | USD |
| META | META.US | XNAS | USD |
| AMZN | AMZN.US | XNAS | USD |
| JNJ | JNJ.US | XNYS | USD |
| ASML | ASML.AS | XAMS | EUR |
| SAP | SAP.XETRA | XETR | EUR |
| SAN | SAN.MC | BMEX | EUR |
| SPY | SPY.US | ARCX | USD |
| VWCE | VWCE.XETRA | XETR | EUR |
| BTC | BTC-USD.CC | Mercado cripto agregado; proveedor pendiente | USD |
| ETH | ETH-USD.CC | Mercado cripto agregado; proveedor pendiente | USD |

Evidencia de símbolos EODHD: su API EOD usa `SYMBOL.EXCHANGE`, admite `.AS`, `.XETRA` y `.MC`; la ficha de SAN.MC identifica Madrid/BMEX y la ficha de VWCE.XETRA confirma el ETF en Xetra. El catálogo de instrumentos de cada proveedor debe consultarse antes de cualquier llamada; los fallos de símbolo pueden consumir cuota. Fuentes: https://eodhd.com/financial-apis/api-for-historical-data-and-volumes ; https://eodhd.com/financial-apis/exchanges-api-list-of-tickers-and-trading-hours ; https://eodhd.com/financial-summary/SAN.MC ; https://eodhd.com/financial-summary/VWCE.XETRA

### 13.3 Comparativa de cobertura y coste operativo estimado

Supuesto homogéneo: una descarga EOD diaria, una consulta de serie por instrumento cuando el endpoint es individual, sin fundamentals ni noticias en esa misma cifra. Los endpoints agrupados se señalan por separado.

| Proveedor / plan gratis | Cobertura probable en el universo | Consumo EOD estimado | Histórico / frescura publicada | Limitación determinante |
|---|---|---:|---|---|
| **EODHD Free** | Candidato para los 12: acciones USA, ASML, SAP, SAN, SPY, VWCE, BTC y ETH; confirmar los 12 en Exchanges API. | **12 llamadas/día** (una por símbolo) de un máximo de 20; 60% del cupo. | 1 año EOD. | El endpoint EOD sirve un símbolo por request. Demo sólo cubre un conjunto fijo y no demuestra cobertura de los 12. No incluye automáticamente todos los endpoints/fundamentals. |
| **Twelve Data Basic** | Candidato para 6 acciones/ETF USA y 2 cripto; **no asumir cobertura gratuita de las 4 posiciones europeas**. | 8 créditos por ciclo (1 por símbolo en `/time_series`); límite 8/min y 800/día. | Series históricas; datos USA/ETF y cripto en tiempo real según el plan, sujeto al instrumento. | Los 8 símbolos consumen todo el cupo de un minuto; no queda margen para otro endpoint en ese minuto. Europa requiere verificar plan/add-on y derechos de mercado. |
| **FMP Basic** | 6 instrumentos USA (5 acciones + SPY) como base; cripto y Europa quedan condicionados a la disponibilidad efectiva del endpoint Basic. | **12 llamadas/día** si cada símbolo usa una petición EOD; máximo publicado 250/día. | Pricing anuncia EOD y hasta 5 años en Basic; el acceso efectivo a cada endpoint/dataset debe comprobarse. | Hay una discrepancia en la documentación: el plan Basic describe cobertura USA, mientras que el endpoint EOD Light se etiqueta como disponible globalmente. No dar por cubierta Europa sin validación. Términos limitan la acumulación/archivo sustitutivo. |
| **Massive Stocks Basic** | 6 instrumentos USA (5 acciones + SPY). No cubre las 4 posiciones europeas ni debe suponerse que el plan Stocks incluye cripto. | 6 peticiones individuales, por lo que se necesitan al menos 2 minutos a 5 req/min; alternativa: 1 llamada al endpoint de mercado agrupado USA, que devuelve todo el mercado y exige filtrar localmente. | 2 años; EOD disponible después de medianoche ET para el día anterior. | No permite descargar el EOD del mismo día antes de medianoche ET. El endpoint agrupado reduce peticiones, pero descarga mucho más dato del necesario. |
| **Alpaca Basic** | 6 instrumentos USA (5 acciones + SPY). No Europa; cripto debe validarse por separado. | **1 petición agrupada** de barras para los 6 símbolos, dentro de 200 llamadas/min. | Histórico desde 2016; feed IEX en tiempo real. La restricción de los últimos 15 minutos afecta a SIP reciente; barras SIP con más de 15 minutos son accesibles. | Para EOD histórico puede usarse SIP con corte superior a 15 minutos, pero el dato en tiempo real gratuito es IEX, no el mercado consolidado. Especificar siempre `feed`. |
| **Alpha Vantage Free** | Acciones globales potencialmente; ETF VWCE y cripto no quedan validados para este universo. | **12 peticiones/día** si cada instrumento se consulta individualmente; máximo 25/día. | `TIME_SERIES_DAILY` ofrece OHLCV bruto y 25+ años; los datos ajustados requieren otro endpoint cuya disponibilidad gratuita no debe asumirse. | El cupo deja sólo 13 peticiones para cualquier otro endpoint. Datos USA en tiempo real y retrasados 15 minutos son premium. |
| **Finnhub Free** | Cotizaciones USA y algunas funciones auxiliares; no considerar cubiertos los históricos EOD de los 12. | Hasta 12 consultas de quote en teoría; cuota publicada habitualmente 60/min, pero el acceso free a cada endpoint requiere confirmación. | No se ha confirmado acceso gratuito a velas históricas OHLC para este proyecto. | No incluir en el cálculo de ingesta EOD: la evidencia pública consultada no permite asegurar que `stock/candle` y `crypto/candle` estén disponibles en Free. |
| **Stooq** | No validado. | No calculable. | No verificados endpoint, frecuencia ni profundidad. | No usar en automatización hasta localizar API y licencia oficial inequívocas. |

Fuentes oficiales principales:
- EODHD planes, EOD y costes: https://eodhd.com/help/plans ; https://eodhd.com/financial-apis/api-for-historical-data-and-volumes ; https://eodhd.com/help/limits
- Twelve Data Basic y pesos por símbolo: https://twelvedata.com/pricing ; https://support.twelvedata.com/en/articles/5615854-credits ; documentación: https://twelvedata.com/docs
- FMP Basic y EOD Light: https://site.financialmodelingprep.com/pricing-plans ; https://site.financialmodelingprep.com/es/developer/docs
- Massive Stocks Basic, barras individuales y resumen agrupado: https://massive.com/pricing?product=stocks ; https://massive.com/docs/rest/stocks/aggregates/custom-bars ; https://massive.com/docs/rest/stocks/aggregates/daily-market-summary ; disponibilidad tras medianoche ET: https://massive.com/knowledge-base/article/on-the-free-basic-plan-when-can-i-pull-the-previous-trading-days-data
- Alpaca Basic, feeds y llamadas: https://docs.alpaca.markets/us/v1.1/docs/about-market-data-api ; endpoint multi-símbolo: https://docs.alpaca.markets/us/reference/stockbars ; aclaración de SIP y últimos 15 minutos: https://forum.alpaca.markets/t/cant-read-spy-minutes/14293
- Alpha Vantage límites y datos diarios: https://www.alphavantage.co/support/ ; https://www.alphavantage.co/documentation/
- Finnhub endpoints y términos: https://finnhub.io/docs/api ; https://finnhub.io/pricing ; https://finnhub.io/terms-of-service

### 13.4 Qué significan realmente las cuotas

- **EODHD:** una petición HTTP al endpoint EOD de un símbolo equivale a una llamada, incluso si devuelve 404. La consulta de 12 símbolos consumiría 12 de las 20 llamadas diarias, antes de cualquier consulta adicional.
- **Twelve Data:** el coste es por crédito/símbolo y endpoint, no simplemente por petición HTTP. `/time_series` cuesta 1 crédito por símbolo; 8 símbolos en una misma consulta consumen 8 créditos.
- **Massive:** el límite de 5 es por peticiones/minuto. Se puede consultar un ticker por petición o recuperar el mercado USA completo con el endpoint agrupado. La segunda alternativa ahorra llamadas, pero aumenta datos descargados y trabajo local.
- **Alpaca:** el endpoint de barras acepta una lista de símbolos en una sola petición; no debe multiplicarse el consumo por seis si se utiliza correctamente el modo batch.
- **FMP y Alpha Vantage:** sus límites publicados se expresan en peticiones/día; para el cálculo conservador se considera una petición por símbolo. No se ha demostrado un batch EOD que reduzca el coste para este conjunto.

### 13.5 Noticias, eventos y segunda ejecución selectiva

La segunda ejecución no debe volver a descargar las 12 series de precios. Propuesta:
1. Consultar GDELT para descubrir noticias/eventos nuevos, filtrando por entidades y ventana temporal; actualizar metadatos y deduplicar.
2. Confirmar cualquier evento material con fuente primaria: relaciones con inversores, SEC EDGAR para emisores USA, comunicados regulatorios o bolsa correspondiente.
3. Recalcular sólo los activos afectados y sus relaciones; si el evento no cambia la tesis o no hay evidencia, no emitir alerta.
4. Marketaux puede evaluarse como alternativa de noticias (100 solicitudes/día y hasta 3 artículos por petición), pero no usar snippets/guardar contenido ni enviarlo a LLM hasta cerrar sus condiciones de almacenamiento, retención y tratamiento.

GDELT publica streams principales con actualización aproximada de 15 minutos y permite reutilizar datasets con atribución; no concede derechos sobre el artículo enlazado. SEC EDGAR ofrece APIs públicas, con User-Agent identificable y límite fair-access de 10 solicitudes por segundo. Fuentes: https://www.gdeltproject.org/about.html ; https://www.gdeltproject.org/data.html ; https://www.sec.gov/search-filings/edgar-application-programming-interfaces ; https://www.marketaux.com/pricing ; https://www.marketaux.com/faq

### 13.6 Recomendación provisional

1. **Primer candidato a prueba EOD integral: EODHD Free**, porque su formato y catálogo parecen cubrir los mercados del universo y el consumo teórico (12/20) cabe en la cuota diaria. El año de histórico es insuficiente para validar estrategias de largo plazo y la cobertura exacta debe probarse.
2. **Contraste USA: Alpaca Basic**, usando barras SIP históricas de más de 15 minutos para comparar el cierre consolidado; IEX sólo como feed separado y etiquetado.
3. **Contraste de precio EOD: Alpha Vantage o FMP Basic**, con atención a ajustes corporativos, acceso por símbolo y condiciones de almacenamiento.
4. **Twelve Data Basic** es útil para una prueba USA/cripto, pero su límite de 8 créditos/min y la cobertura europea lo hacen incompleto para el universo total.
5. **Massive Basic** es alternativa USA EOD, pero el retraso hasta medianoche ET y el límite de 5 peticiones/min lo hacen menos cómodo que una consulta agrupada.
6. **Finnhub y Stooq no entran aún en la shortlist de precios EOD**: falta confirmar acceso free a candles y/o licencia automatizable.

**Conclusión:** la cuota no es el principal obstáculo. El principal riesgo es cobertura y derechos de uso, seguido por la profundidad histórica. No existe aún evidencia suficiente para afirmar que un proveedor gratuito cubra los 12 activos con cinco años de OHLCV ajustado y permisos de almacenamiento/backtesting. No iniciar desarrollo ni emitir señales hasta validar esto.

### 13.7 Restricciones y siguiente paso

- No se han ejecutado llamadas API, creado cuentas, usado claves ni consumido cuotas.
- Las cifras anteriores son estimaciones derivadas de documentación oficial, no pruebas.
- Antes de seleccionar proveedor, ejecutar una prueba pequeña y reproducible con los símbolos exactos, OHLCV, ajustes, timestamps, huecos, moneda y profundidad histórica.
- La prueba debe registrar respuestas y errores sin guardar credenciales; no activar planes de pago.
- La siguiente fase requiere autorización expresa del usuario para consumir cuotas gratuitas y/o utilizar credenciales personales.


---

## 14. Estado de pruebas técnicas autorizadas — 24-11-2026

El usuario ha autorizado pruebas limitadas con cuotas gratuitas. La autorización **no** incluye contratar planes, activar pruebas de pago, crear cuentas en su nombre ni compartir claves en el chat.

### 14.1 Acceso disponible sin credenciales
- EODHD publica un token demo que sólo funciona con una lista reducida de símbolos de ejemplo: AAPL.US, TSLA.US, VTI.US, AMZN.US, MCD.US y BTC-USD.CC. Permite comprobar el formato de respuesta para AMZN y BTC, pero no validar la cobertura de los 12 instrumentos. Documentación: https://eodhd.com/financial-apis/quick-start-with-our-financial-data-apis
- Alpaca permite consultar histórico de cripto sin autenticación; los endpoints de acciones requieren API key y secret. Documentación: https://docs.alpaca.markets/us/v1.4.2/docs/about-market-data-api ; https://alpaca.markets/sdks/python/market_data.html
- Las acciones USA de Alpaca requieren autenticación incluso en el plan Basic gratuito. El feed IEX es el feed realtime incluido; el acceso a SIP reciente está restringido y no debe confundirse con acceso consolidado gratuito. Documentación: https://docs.alpaca.markets/us/docs/market-data-faq

### 14.2 Limitación del entorno de ejecución
En esta sesión, el navegador de investigación no pudo abrir directamente los endpoints JSON y el entorno de ejecución no dispone de resolución DNS/salida de red para efectuar llamadas HTTP. Por tanto, **no se ha ejecutado ninguna petición API real en esta sesión**. No declarar una prueba como realizada basándose únicamente en documentación, ni confundir los ejemplos públicos de la documentación con respuestas de API obtenidas.

### 14.3 Próximo procedimiento de prueba
1. Preparar un pequeño harness reproducible, separado de la aplicación, para consultar EODHD y Alpaca.
2. El titular crea las cuentas gratuitas si decide utilizarlas y guarda las claves localmente o en secretos de GitHub Actions; nunca las pega en chats, commits, archivos de configuración ni logs.
3. Probar primero sólo los endpoints necesarios para resolver símbolos y obtener 1–3 barras recientes por activo, evitando descargas históricas masivas.
4. Medir llamadas/créditos realmente consumidos y capturar status HTTP, esquema, símbolo, moneda, timestamps, volumen y mensajes de error. No registrar claves ni datos sensibles.
5. No consultar endpoints de noticias, fundamentales o intradía en esta primera prueba.
6. Revisar la salida y decidir si se autoriza ampliar histórico o comparar proveedores adicionales.

**Estado:** autorización recibida; ejecución bloqueada hasta disponer de credenciales gratuitas para endpoints autenticados y de un entorno con conectividad de red. No hay resultados técnicos de API todavía.


---

## 14. Harness de validación local (24-11-2026)

**Estado inicial actualizado el 24-11-2026:** el titular ha ejecutado el harness localmente y ha aportado un informe JSON. EODHD y Alpaca ya tienen resultados empíricos iniciales; véase la sección 15. La prueba adicional Alpaca IEX sigue pendiente. No interpretar la configuración del script como prueba de cobertura.

- Script: `scripts/validate-providers.mjs` (Node.js >= 18, sin dependencias externas).
- Instrucciones Windows/PowerShell: [docs/PROVIDER_VALIDATION_WINDOWS.md](PROVIDER_VALIDATION_WINDOWS.md).
- Plantilla local: `.env.local.example`; el titular la copia como `.env.local`.
- `.env.local` y `validation-results/` están excluidos de Git mediante `.gitignore`.
- Las claves se cargan en variables de entorno del proceso; no se imprimen ni se escriben en el informe. No compartir el archivo local de credenciales.

### Límites implementados

| Fuente | Peticiones máximas por ejecución | Parámetros principales | Datos conservados |
|---|---:|---|---|
| EODHD Free | 12 individuales | EOD diario, ventana de 7 días naturales, sin reintentos | Hasta 3 barras por símbolo; 12 unidades estimadas sobre 20 diarias |
| Alpaca Basic | 1 agrupada | 6 símbolos USA: NVDA, MSFT, META, AMZN, JNJ y SPY; timeframe 1Day; feed SIP; adjustment raw; límite de respuesta 100 barras | Hasta 3 barras por símbolo |

La consulta EODHD se limita a los 12 identificadores de la tabla 13.2. Alpaca no se utiliza para los cuatro instrumentos europeos ni para cripto. Si faltan credenciales de un proveedor, ese proveedor queda omitido sin petición. El script no reintenta ni pagina resultados de Alpaca.

### Salida

El script crea localmente un JSON bajo `validation-results/` con fecha/hora, ventana, cobertura, símbolos aceptados/no encontrados, moneda, timestamps, OHLCV, adjusted close cuando EODHD lo devuelve, errores resumidos y consumo estimado. El informe no contiene credenciales.

**Importante sobre la cuota:** 12 es el máximo de peticiones EODHD iniciadas por ejecución y la estimación conservadora de consumo; confirmar el contador real de la cuenta tras la prueba. No ejecutar repetidamente el mismo día. Una petición agrupada Alpaca se contabiliza como una llamada HTTP, no seis.

### Evidencia pendiente

- [ ] El titular ejecuta el script desde Windows con sus claves gratuitas locales.
- [ ] Adjunta al chat únicamente el JSON generado, nunca `.env.local`.
- [ ] Contrastar consumo estimado con el contador real EODHD.
- [ ] Revisar símbolos aceptados, monedas, fechas, OHLCV, errores, ajustes y diferencias EODHD/Alpaca.
- [ ] Actualizar esta sección con resultados observados, separándolos de hipótesis documentales.

Hasta completar esos puntos, EODHD sigue siendo primer candidato documental y Alpaca un contraste USA; ninguno queda validado ni seleccionado.


---

## 15. Resultados de la primera ejecución local (24-11-2026)

**Evidencia:** informe aportado por el titular en `validation-results/provider-validation-2026-11-24T11-33-28-667Z.json`. Ventana consultada: 2026-11-17 a 2026-11-24. Se conservaron hasta tres barras recientes por símbolo.

| Proveedor | Resultado observado | Peticiones | Lectura |
|---|---|---:|---|
| EODHD Free | 12/12 símbolos aceptados; 0 errores | 12 | Cobertura básica confirmada para el universo probado y esos identificadores. No valida exactitud, frescura suficiente para operar, profundidad histórica ni derechos de almacenamiento/uso. |
| Alpaca Basic, feed SIP | HTTP 403: `subscription does not permit querying recent SIP data`; 0/6 símbolos | 1 | El feed SIP solicitado no está habilitado en esta modalidad. No demuestra que Alpaca Basic no funcione: su feed gratuito previsto para la prueba es IEX. |

**Cuota:** EODHD registra 12 peticiones iniciadas, equivalentes a 12 unidades estimadas frente a la referencia documental de 20/día. El titular debe contrastar el consumo con el contador real de su cuenta; la estimación del script no sustituye ese contador.

**Interpretación y límites:**
- EODHD queda como candidato técnico principal para continuar la evaluación, no como proveedor aprobado.
- Alpaca no queda descartado. Se ha añadido el modo `--alpaca-only`, que consulta exclusivamente Alpaca con `feed=iex` y evita por completo nuevas llamadas a EODHD.
- IEX representa operaciones de ese centro de negociación, no el volumen consolidado SIP. No comparar sus volúmenes como si fueran equivalentes.
- La muestra de tres barras por símbolo es demasiado pequeña para validar ajustes corporativos, huecos, series históricas o precisión frente a una fuente independiente.
- No se ha validado aún el uso de datos en automatizaciones, almacenamiento persistente ni procesamiento por LLM; siguen sujetos a los términos del plan y sus fuentes subyacentes.

**Pendiente:** ejecutar una sola vez `node .\\scripts\\validate-providers.mjs --alpaca-only` desde PowerShell y aportar el nuevo JSON. No ejecutar el modo completo para esta comprobación, porque volvería a consumir hasta 12 llamadas EODHD.

---

## 16. Resultado de la prueba Alpaca Basic con IEX (24-11-2026)

**Evidencia:** informe aportado por el titular: `validation-results/provider-validation-2026-11-24T11-54-56-212Z.json`. Modo `alpaca-only-iex`; ventana 2026-11-17 a 2026-11-24.

| Proveedor | Resultado observado | Peticiones | Lectura |
|---|---|---:|---|
| Alpaca Basic, feed IEX | 6/6 símbolos aceptados (NVDA, MSFT, META, AMZN, JNJ y SPY); 0 ausentes | 1 agrupada | Acceso técnico EOD diario confirmado para los seis símbolos USA probados mediante IEX. |
| EODHD | Omitido expresamente | 0 | El modo aislado respetó el límite y no consumió cuota EODHD. |

Parámetros: `timeframe=1Day`, `feed=iex`, `adjustment=raw`; hasta tres barras por símbolo; sin reintentos ni paginación. No se detectó página adicional.

**Interpretación y límites:**
- Alpaca Basic queda confirmado como candidato técnico complementario para barras diarias de esos seis activos USA; no como proveedor aprobado para producción.
- IEX sólo representa operaciones reportadas por ese centro de negociación. Sus volúmenes no son comparables directamente con el volumen consolidado SIP. Los precios también deben contrastarse antes de confiar en ellos.
- La muestra de tres barras no valida precisión, cobertura intradía, histórico profundo, ajustes corporativos ni continuidad.
- Esta prueba no cubre los cuatro instrumentos europeos ni BTC/ETH.
- Sigue pendiente revisar derechos de uso, almacenamiento, automatización, derivados y procesamiento por LLM bajo los términos aplicables y los derechos de mercado.
- La ejecución anterior sin claves no realizó llamadas; la prueba válida es la del informe de las 11:54:55Z.

**Estado conjunto:** EODHD devolvió 12/12 símbolos en la primera prueba; Alpaca IEX devolvió 6/6 símbolos USA en esta segunda prueba aislada. Son resultados iniciales de cobertura técnica, no una comparación de exactitud ni una decisión de arquitectura.

**Siguiente validación recomendada:** comparar EODHD y Alpaca IEX para los seis símbolos USA en fechas comunes, verificando OHLC y cierres con una tercera fuente independiente. No comparar volúmenes IEX con volúmenes consolidados. Después, evaluar histórico y ajustes corporativos. No repetir consultas EODHD ni consumir nuevas cuotas hasta definir una prueba concreta.

---

## 17. Contraste de precios USA con referencias externas (24-11-2026)

**Objetivo:** contrastar los datos EODHD y Alpaca IEX ya almacenados, sin nuevas llamadas API ni consumo de cuotas. Se compararon las sesiones comunes del 19, 20 y 23 de noviembre de 2026 para NVDA, MSFT, META, AMZN, JNJ y SPY.

### Cierres EODHD frente a Yahoo Finance

Los 18 cierres EODHD coinciden con los cierres publicados por Yahoo Finance al céntimo (seis símbolos × tres sesiones):

| Símbolo | 19 nov. | 20 nov. | 23 nov. |
|---|---:|---:|---:|
| NVDA | 145.98 | 125.53 | 165.05 |
| MSFT | 498.30 | 484.52 | 492.50 |
| META | 596.22 | 560.84 | 597.60 |
| AMZN | 257.37 | 246.82 | 255.39 |
| JNJ | 267.14 | 270.47 | 270.05 |
| SPY | 715.87 | 689.81 | 722.29 |

Referencias históricas consultadas:
- Yahoo Finance: https://finance.yahoo.com/quote/NVDA/history/
- https://finance.yahoo.com/quote/MSFT/history/
- https://finance.yahoo.com/quote/META/history/
- https://finance.yahoo.com/quote/AMZN/history/
- https://finance.yahoo.com/quote/JNJ/history/
- https://finance.yahoo.com/quote/SPY/history/
- Contraste adicional de META con su página oficial de información bursátil: https://investor.atmeta.com/stock-info/default.aspx

**Lectura:** es una señal favorable para los cierres EODHD en esta muestra. No demuestra independencia plena de la cadena de suministro de Yahoo ni exactitud general; los datos de ambas plataformas podrían compartir proveedores subyacentes. La muestra es de sólo tres sesiones y seis activos.

### Alpaca IEX frente a EODHD

Los cierres IEX difieren ligeramente de EODHD. En los 18 pares, la diferencia absoluta media es aproximadamente 0,068%; la máxima, 0,169% (MSFT, 20 nov.). Es compatible con una muestra de operaciones de un solo centro de negociación frente a una referencia de mercado más amplia, pero no permite afirmar que IEX reproduzca el cierre consolidado oficial.

No comparar volúmenes IEX con volúmenes EODHD/SIP. IEX presenta volúmenes muy inferiores porque sólo recoge operaciones de ese centro.

### Discrepancia de adjusted close de JNJ: explicada

EODHD devuelve `adjustedClose=268.71` para JNJ el 23 nov., mientras Yahoo muestra `Adj Close=270.05`. La diferencia corresponde exactamente al dividendo de **1,34 USD** cuyo ex-date es el 24 nov. de 2026, anunciado por la propia Johnson & Johnson: https://www.jnj.com/media-center/press-releases/johnson-johnson-announces-quarterly-dividend-for-fourth-quarter-2026

La metodología oficial de EODHD confirma que `adjusted_close` ajusta por splits y dividendos, mientras OHLC permanece sin ajustar: https://eodhd.com/help/methodology. En este caso aplica el factor:

`(270.05 - 1.34) / 270.05 = 0.99503796`

Ese factor produce 268.71 para el 23 nov., 269.1279 para el 20 nov. y 265.8144 para el 19 nov., coincidiendo con el informe EODHD. Por tanto, la diferencia observada se explica por convenciones/corte de ajuste distintos; no es evidencia de un error en el cierre raw. No mezclar `close` y `adjustedClose` entre proveedores sin normalizar su fecha de referencia y metodología.

### Conclusión provisional

- EODHD: candidato técnico prometedor para EOD de los seis activos USA y, por la primera prueba, del universo de 12 instrumentos. No aprobado aún.
- Alpaca Basic IEX: candidato técnico complementario; no usar sus volúmenes como volumen consolidado.
- Los cierres EODHD reciben una validación externa inicial favorable, no una certificación de calidad.
- La calidad de `adjustedClose`, especialmente JNJ, queda abierta.
- Las condiciones de licencia, almacenamiento y uso individual siguen siendo un filtro independiente de la calidad técnica.

**Siguiente paso recomendado:** resolver la semántica de ajustes y dividendos de JNJ y, en paralelo, validar la cobertura histórica EODHD de varios años con una muestra acotada. No hacer nuevas llamadas API hasta definir símbolos, fechas y consumo máximo de la prueba.



---

## 18. Prueba acotada de profundidad histórica EODHD — autorizada, pendiente de ejecución

El usuario ha autorizado una prueba adicional de exactamente cuatro peticiones para NVDA.US, ASML.AS, VWCE.XETRA y BTC-USD.CC. El modo `--history-sample` consulta barras diarias desde 2025-11-24 hasta 2026-11-24, conserva todas las barras devueltas y registra número de barras y primera/última fecha.

**Límites de ejecución:**
- Máximo cuatro peticiones EODHD, una por símbolo; sin reintentos ni paginación.
- Alpaca queda expresamente omitido.
- Ventana fija de un año; no ampliar fechas ni hacer consultas adicionales.
- Consumo estimado: cuatro unidades. Si se suman a las 12 llamadas iniciales del mismo día, serían 16/20 según la cuota documental; el contador real de la cuenta prevalece.
- El resultado todavía no está disponible. No inferir cobertura histórica ni continuidad hasta revisar el JSON generado por el titular.

**Objetivo de evaluación:** profundidad realmente devuelta, continuidad observable, fechas inicial/final, huecos y consistencia de OHLC/adjustedClose en cuatro clases de activo/mercado. Una muestra anual no demuestra acceso a más de un año, exactitud independiente ni derechos de almacenamiento/uso.

Instrucciones exactas y comando: [PROVIDER_VALIDATION_WINDOWS.md](PROVIDER_VALIDATION_WINDOWS.md), sección 4C.


---

## 17. Muestra histórica EODHD — resultados analizados (24-11-2026)

### Alcance y consumo
- El titular ejecutó localmente `node .\\scripts\\validate-providers.mjs --history-sample`.
- Ventana solicitada: 2025-11-24 a 2026-11-24; barras diarias.
- Instrumentos: `NVDA.US`, `ASML.AS`, `VWCE.XETRA` y `BTC-USD.CC`.
- EODHD: 4 peticiones intentadas, 4 completadas, cobertura 4/4 y consumo estimado de 4 unidades.
- Alpaca: omitido; 0 peticiones y 0 consumo.
- Sin reintentos ni paginación. El informe JSON se conserva localmente en `validation-results/` y no se incorpora al repositorio.

### Cobertura observada
| Símbolo | Barras | Primera fecha | Última fecha | MIC / mercado devuelto | Moneda |
|---|---:|---|---|---|---|
| NVDA.US | 251 | 2025-11-24 | 2026-11-23 | XNAS | USD |
| ASML.AS | 255 | 2025-11-24 | 2026-11-23 | XAMS | EUR |
| VWCE.XETRA | 253 | 2025-11-24 | 2026-11-23 | XETR | EUR |
| BTC-USD.CC | 366 | 2025-11-24 | 2026-11-24 | CRYPTO-AGGREGATE | USD |
| **Total** | **1.125** | | | | |

Los activos bursátiles terminan el 23-11; la ausencia de barra del 24-11 no se clasifica como fallo, ya que la sesión/cierre y publicación podían no estar completados al ejecutar la consulta. BTC presenta datos diarios todos los días de la ventana.

### Controles estructurales realizados
- Los cuatro símbolos devolvieron HTTP 200 y estado `accepted`.
- No se observaron fechas duplicadas; las series están ordenadas ascendentemente.
- No se observaron barras OHLC inválidas (máximos/mínimos incompatibles con apertura, cierre o rango).
- No se observaron volúmenes cero o negativos.
- No se observaron huecos en la serie BTC. Los huecos bursátiles son compatibles con fines de semana/festivos, pero no se cruzaron formalmente con calendarios oficiales.
- `adjustedClose` difiere de `close` en 198/251 barras de NVDA y 234/255 de ASML; no difiere en VWCE ni BTC. Esto es compatible con ajustes corporativos/distribuciones, pero no se han validado individualmente todos los eventos.
- Mantener separados `close` (precio nominal) y `adjustedClose` (serie ajustada). No mezclar series ajustadas de proveedores distintos sin normalizar su metodología y fecha de referencia.

### Anomalías que requieren contraste
Se observan movimientos diarios extremos y sincronizados en NVDA, ASML y VWCE:
- 20-11: NVDA aproximadamente -14,0%; ASML -9,33%; VWCE -3,35%.
- 23-11: NVDA aproximadamente +31,48%; ASML +8,92%; VWCE +3,58%.

La sincronía justifica contrastar fechas, precios y posibles incidencias de proveedor/calendario antes de usar la serie en señales o backtesting. No se concluye que sean errores sin una fuente independiente. No consumir más cuota EODHD para esta comprobación.

### Conclusión y límites
La prueba aporta evidencia favorable de disponibilidad, cobertura anual y consistencia estructural para estos cuatro instrumentos. **EODHD queda validado provisionalmente sólo para esta muestra técnica; no queda aprobado para producción ni para backtesting.**

La prueba no demuestra precisión absoluta, completitud de toda la historia, estabilidad/SLA, ausencia de errores semánticos, derechos de licencia, permisos de almacenamiento/automatización/LLM ni cobertura histórica suficiente para estrategias de largo plazo. Las barras bursátiles tampoco se contrastaron una a una con una fuente independiente.

Siguientes verificaciones: contrastar los movimientos extremos con una fuente independiente sin nuevas llamadas EODHD; revisar eventos corporativos que explican `adjustedClose`; completar la revisión de licencia individual y derechos de uso antes de seleccionar proveedor.


---

## 18. Investigación del Explorador de acciones — 24-11-2026

La investigación documental detallada, con matriz de fuentes, mercados, licencias, arquitectura y pipeline de filtrado, queda en [docs/EXPLORER_DESIGN.md](EXPLORER_DESIGN.md). Esta sección resume el estado vigente y no sustituye las evidencias históricas de las secciones anteriores.

### Conclusiones vigentes
- El universo del Explorador queda limitado a acciones cotizadas de EE. UU. y Europa; ETF y cripto se mantienen en seguimiento separado.
- Catálogo USA: Nasdaq Trader (nasdaqlisted/otherlisted), directorios de bolsas y Massive All Tickers como fuente complementaria.
- Catálogo UE/EEE: ESMA FIRDS como referencia regulatoria amplia (full semanal, delta/cancelaciones diarias), filtrada por CFI/MIC/estado y contrastada con directorios de bolsas. LSE requiere fuente separada.
- Identidad: no usar ticker como clave primaria. Normalizar issuer, security/share class, ISIN, FIGI, LEI/CIK, MIC, moneda, listing status y vigencia de símbolos.
- Massive Stocks Basic es candidato técnico USA: directorio diario, 2 años EOD, endpoint agrupado USA y 5 req/min. Sus términos restringen a uso personal/no comercial, prohíben compartir y obligan a borrar datos/cachés dentro de 30 días tras finalizar la licencia. No aprobado; confirmar elegibilidad y retención.
- Euronext declara gratuito el uso interno de datos retrasados, pero diferencia display y non-display; el uso automatizado/cálculos puede requerir acuerdo directo. BME mantiene licencias y tarifas separadas display/non-display desde 23-08-2026. No asumir que datos visibles gratuitamente permiten automatización persistente.
- SEC EDGAR proporciona APIs públicas de submissions y XBRL sin API key, con actualización durante el día y bulk ZIP nocturno. Respetar User-Agent y fair access (máximo 10 req/s en SEC.gov).
- FMP Basic: 250 llamadas/día y EOD/profile/reference; fundamentals/ratios anuales y news se anuncian desde Starter, no en Basic.
- GDELT: metadatos/datasets reutilizables sin tarifa con atribución, pero los derechos de los artículos subyacentes no se transfieren. Usar para descubrimiento, confirmar con filings y fuentes primarias.
- ESAP comienza a recopilar información en 2026 y su portal público está previsto para julio de 2027; la disponibilidad será gradual. No basar la v1 en una API paneuropea que todavía no existe.

### Decisión provisional de arquitectura
Separar adaptadores de catálogo, precios, fundamentales, noticias y eventos. El explorador amplio requiere precios EOD para cada valor elegible; un universo amplio sin cobertura de precios no permite detectar anomalías de mercado. Los fundamentales se enriquecen sólo para candidatos, no para todas las compañías desde el primer paso.

### Bloqueo
No se ha encontrado una fuente gratuita paneuropea de OHLCV EOD que combine cobertura amplia, automatización, almacenamiento histórico y derechos claros. EODHD Free (20 llamadas/día, un año) no escala al universo amplio. Massive no cubre Europa y no debe considerarse archivo histórico permanente. No iniciar desarrollo ni consumir cuotas adicionales hasta resolver el bloqueo y autorizar una prueba concreta.

### Estado de validación
Toda esta revisión es documental. No se han hecho llamadas API, usado credenciales, creado cuentas ni consumido cuotas. Las pruebas EODHD y Alpaca descritas en secciones anteriores no se repiten ni se amplían por esta investigación.


---

## 19. Ficheros MiFIR post-trade y EuroCTP — actualización 24-11-2026

La investigación adicional identifica una alternativa importante para Europa: los ficheros públicos de transparencia post-trade retrasada. El Reglamento Delegado (UE) 2025/1156, artículos 23–25, exige acceso público no discriminatorio y gratuito a datos retrasados 15 minutos, en formato machine-readable; el post-trade debe publicarse en ficheros diarios aptos para extracción automatizada y disponibles al menos hasta el siguiente día hábil.

### Fuentes
- **Euronext Trades Files:** CSV de operaciones retrasadas para Amsterdam, Brussels, Dublin, Lisbon, Milan, Oslo y Paris; ventanas hasta el día anterior; descarga gratuita. Sus términos dicen que el uso es gratuito y sin restricciones salvo distribución. Candidato para construir barras propias por venue.
- **Deutsche Börse/Xetra:** JSON.gz post-trade y pre-trade, 15 min retraso, actualización cada minuto y disponibilidad hasta medianoche del siguiente día hábil. Uso gratuito sujeto a términos; non-display/feeds requieren aclaración.
- **Cboe Europe:** ficheros CSV minutely y diarios; operaciones de sus venues BXE/CXE/DXE y APA/MTF reportadas a sus APA. No representa por sí solo toda la negociación de una acción en Europa.
- **BME APA post-trade:** JSON legible mecánicamente; página oficial limita copia/descarga a uso personal e interno y exige autorización para usos comerciales o redistribución de pago. Automatización sistemática no confirmada.
- **LSEG delayed transparency:** datos retrasados de XLON/Turquoise/APA; LSEG exige licencia para non-display, derived data y otras aplicaciones. No usar automatizadamente sin licencia.

### EuroCTP
EuroCTP fue autorizado el 27-07-2026 y lanzó el consolidado europeo de acciones/ETF el 14-09-2026. Es una referencia consolidada de más de un centenar de fuentes/venues, pero su gratuidad para minoristas no equivale a permiso de ingesta automatizada:
- acceso web gratuito para Retail Investors/Non-Professional Clients tras declarar estatus;
- Non-Display Use incluye acceso/procesamiento no mostrado en formato humano;
- la política exige Data Licence previa para Non-Display Use;
- fee schedule 08-04-2026: Data Licence 4.000 €/mes por Client Group; Web API 56 €/mes adicional; histórico €204 por día. Documento sujeto a revisión ESMA.
Conclusión: útil para consulta visual y contraste, no viable para escáner automático personal con tarifas publicadas.

### Reevaluación de agregadores
- Stooq: histórico diario interesante, pero sin API oficial documentada y acceso automatizado no fiable; no usar endpoints no oficiales.
- Alpha Vantage: 25 req/día; daily adjusted premium; ventana compacta de 100 barras por defecto; no escala a miles.
- Twelve Data: EOD global disponible en planes Grow o superiores; Basic gratis está limitado a realtime USA/FX/crypto y no resuelve EOD global. Algunos mercados europeos figuran como no soportados/licencia requerida.
- OHLC.io: buen diseño técnico (IDs estables, corporate actions, cobertura point-in-time, bulk por fecha), pero el plan gratuito sólo seis símbolos USA y Europa requiere Pro.
- Yahoo Finance: términos prohíben extracción automatizada sin permiso previo; no usar scraping.

### Limitación metodológica
Los ficheros post-trade de cada venue/APA no son necesariamente un consolidado de todas las sedes de negociación. Las barras OHLCV derivadas deben marcar el MIC y el alcance de la fuente. El volumen de venue no debe etiquetarse como volumen total del instrumento.

Fuentes oficiales y técnicas:
- Reglamento Delegado (UE) 2025/1156: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32025R1156
- MiFIR Art. 13 / ESMA: https://www.esma.europa.eu/publications-and-data/interactive-single-rulebook/mifir/article-13-obligation-make-pre-trade-and
- Euronext trades files y términos: https://marketdata.euronext.com/data-reporting-service/trades-file
- Deutsche Börse delayed data: https://www.mds.deutsche-boerse.com/mds-en/real-time-data/Delayed-data
- Cboe Europe transparency files: https://www.cboe.com/markets/eu/equities/transparency-data
- BME APA post-trade: https://www.bolsasymercados.es/es/otros-servicios/servicios-regulatorios/post-trade-data.html
- LSEG licensing: https://www.londonstockexchange.com/en/markets-products/market-data/market-data-licensing
- EuroCTP ESMA authorisation: https://www.esma.europa.eu/press-news/esma-news/esma-authorises-euroctp-consolidated-tape-provider-shares-and-exchange-traded
- EuroCTP market data policy: https://cdn.auth.euroctp.eu/EuroCTP_Market_Data_Policy.pdf
- EuroCTP fee schedule: https://cdn.auth.euroctp.eu/EuroCTP_Fee_Schedule.pdf
- Twelve Data EOD: https://support.twelvedata.com/en/articles/12682324-end-of-day-eod-pricing-market-data
- Alpha Vantage docs: https://www.alphavantage.co/documentation/
- OHLC.io EOD: https://ohlc.io/data/historical-stock-prices
- Yahoo terms: https://legal.yahoo.com/us/en/yahoo/terms/otos/index.html


## 20. Revisión detallada de feeds europeos — 24-11-2026

### Euronext
La página oficial confirma CSV post-trade, retraso máximo de 15 minutos, timestamps UTC y disponibilidad mínima de 24 horas para Amsterdam, Brussels, Dublin, Lisbon, Milan, Oslo y Paris. Los términos específicos conceden uso gratuito sin restricciones salvo distribución, pero la cabecera de copyright de la misma página prohíbe copiar o redistribuir sin autorización. No queda resuelto si se permite la copia técnica, almacenamiento histórico indefinido o creación de OHLCV internas. La página consultada no publica un diccionario completo de campos ni una muestra descargable verificable. **Candidato prioritario, pendiente de confirmación escrita de derechos y esquema.**

### Deutsche Börse / Xetra
La página oficial confirma JSON.gz, retraso de 15 minutos, actualización cada minuto, UTC y disponibilidad hasta medianoche del siguiente día hábil. La política v2.8 indica uso gratuito si no se comercializan los datos, pero define NDDU de forma amplia e incluye análisis cuantitativo/gestión de cartera en «Other Application Usage»; una aplicación sólo de almacenamiento también puede quedar sujeta a otras licencias. La FAQ dice que el NDDU de datos retrasados no genera tarifa en general salvo excepciones de la lista de precios, pero no resuelve la autorización para persistencia ni el alcance del caso privado automatizado. **No aprobado hasta aclaración escrita de DBAG.**

### Cboe Europe — nuevo feed
La especificación «Delayed Transparency Files» v1.0.7 (31-07-2026) sustituye progresivamente al feed legacy; la migración anunciada termina el 27-11-2026. El feed nuevo ofrece CSV por minuto y fichero diario cuando aplique, sin registro/CAPTCHA/throttling según especificación, con disponibilidad hasta el siguiente día hábil. Incluye ISIN, timestamp de ejecución/publicación, precio, divisa, cantidad, MIC de ejecución/publicación, ID de transacción y flags de cancelación, modificación, tipo de operación y diferimiento. Cubre BXE/CXE/DXE y reportes MTF/APA/SI publicados por Cboe; no consolida todo el mercado europeo. El disclaimer actual dice «Not for Trading or Investment Decisions» y deja la dependencia de los datos bajo riesgo del usuario. **Buen complemento técnico, pero no fuente única ni aprobada para Market Radar.**

### BME y LSEG
BME limita los datos a uso personal e interno; no se ha confirmado que automatización y almacenamiento histórico estén incluidos. LSEG declara que non-display y derived data requieren licencia. Mantener ambas fuentes bloqueadas hasta confirmar derechos.

### Conclusión
Euronext y Xetra siguen siendo las prioridades para un piloto europeo, pero no están aprobadas para ingesta automatizada persistente. Cboe añade cobertura alternativa útil, aunque parcial y con un disclaimer adverso al propósito de la herramienta. Toda barra derivada debe conservar MIC y alcance de fuente; nunca etiquetar volumen de venue/APA como volumen consolidado.

Fuentes oficiales: https://marketdata.euronext.com/data-reporting-service/trades-file ; https://www.mds.deutsche-boerse.com/mds-en/real-time-data/Delayed-data ; https://www.mds.deutsche-boerse.com/resource/blob/4028410/8c40e8b49bbbae4adcf9aee2f8193ad6/data/Market%20Data%20Policy%20Guidelines%20and%20FAQ_V2_8.pdf ; https://cdn.cboe.com/resources/participant_resources/Cboe_Titanium_Europe_Aggregated_Depth_Feed_Specification.pdf ; https://www.cboe.com/markets/eu/equities/transparency-data/ ; https://www.bolsasymercados.es/es/otros-servicios/servicios-regulatorios/post-trade-data.html ; https://dmd.lseg.com/ .


## 21. Uso privado y scraping: precisión legal — 24-11-2026

El uso privado/no comercial no equivale a una exención general de scraping. La Ley de Propiedad Intelectual española (arts. 133 y 135) reconoce el derecho sui generis de bases de datos frente a extracción de partes sustanciales y extracción repetida/sistemática de partes no sustanciales que perjudique su explotación normal. La excepción de copia privada de base de datos del art. 135 se refiere a bases no electrónicas; no es una excepción general para scraping de bases web.

- **Euronext:** sus términos específicos dicen que el uso es gratuito y sin restricciones salvo distribución. Es una base razonable para uso interno y cálculos derivados no distribuidos. Persiste tensión con el aviso de copyright de la página que prohíbe copiar; disponibilidad mínima de 24h no aclara retención indefinida. Evaluación: apto provisionalmente para uso privado derivado, minimizar raw copies y no redistribuir.
- **Xetra/DBAG:** no asumir que todo delayed non-display es gratuito. Guidance Note V4.0 (01-08-2026) establece categorías de licencia MiFIR y Device Access pricing; DBAG excluye análisis técnico avanzado, generación de señales y apoyo a estrategias de su categoría de «simple analytics». Market Radar cae previsiblemente en análisis avanzado. No usar hasta verificar price list/producto concreto; descartar si el coste no es razonable.
- **Cboe:** feed técnicamente rico pero parcial, sin garantía de integridad/continuidad y con disclaimer «Not for Trading or Investment Decisions». No fundamentar señales de inversión en él.

Regla: evaluar por separado acceso automatizado, términos contractuales, derechos de base de datos, uso non-display/derivado, retención y redistribución. La ausencia de lucro no elimina automáticamente las restricciones.

Fuentes: https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930 ; https://marketdata.euronext.com/data-reporting-service/trades-file ; https://www.mds.deutsche-boerse.com/resource/blob/4028410/8c40e8b49bbbae4adcf9aee2f8193ad6/data/Market%20Data%20Policy%20Guidelines%20and%20FAQ_V2_8.pdf ; https://www.mds.deutsche-boerse.com/resource/blob/5322804/5ab2ea48a9787add0f7fc5abbf9e63a4/data/Non-Display%20Guidance%20Note%204_0.pdf ; https://www.cboe.com/markets/eu/equities/transparency-data/ .


## 22. Xetra: precio non-display y encaje de Market Radar

La Price List to the Non-Display Agreement v11_01, vigente desde 01-08-2026, publica para Xetra Post-Trade 480 €/mes Entry, 880 € Medium, 1.400 € Plus y 2.200 € Unlimited (antes de IVA), por cliente/producto/mes. Pero las columnas de Index Calculation y Other Application Usage aparecen vacías para Xetra Post-Trade. Esta última categoría es la que describe análisis cuantitativo y gestión de cartera; además, DBAG excluye de simple analytics el análisis técnico avanzado, la generación de señales y el soporte a estrategias.

No se debe asumir que pagar 480 €/mes permite Market Radar: esa tarifa es para una categoría de trading basada en Device Access. No se ha encontrado una tarifa pública que habilite claramente Other Application Usage para Xetra Post-Trade. Aunque el feed delayed puede descargarse gratis a 15 minutos, eso no resuelve por sí solo el uso non-display avanzado. Decisión: descartar Xetra para screening automático salvo que aparezca una licencia pública aplicable y asumible. No contactar al proveedor.

Fuentes: https://www.mds.deutsche-boerse.com/resource/blob/5107644/e6ec5d6e4bd221a24fcd29716f0bc215/data/NonDisplay_Price_List_11_01.pdf ; https://www.mds.deutsche-boerse.com/mds-en/real-time-data/Delayed-data ; https://www.mds.deutsche-boerse.com/resource/blob/5322804/5ab2ea48a9787add0f7fc5abbf9e63a4/data/Non-Display%20Guidance%20Note%204_0.pdf


## 23. Nasdaq Nordic/Baltic y NGM — profundización documental (25-11-2026)

**Recomendación:** Nasdaq Nordic Equity es el primer candidato para un piloto acotado posterior; NGM queda condicionado por derechos de non-display/derived data. Detalle técnico y jurídico en [EUROPEAN_POST_TRADE_RESEARCH_2026-11-24.md](EUROPEAN_POST_TRADE_RESEARCH_2026-11-24.md), actualización 25-11-2026.

- Nasdaq Regulatory Reports: CSV machine-readable, 15 min delayed, ficheros cada minuto, disponibilidad 48 h; Nasdaq afirma que el CSV individual incluye todos los trades del día de negociación. Uso no comercial gratuito. No se ha publicado/especificado en la documentación examinada el esquema exacto del CSV.
- Nasdaq NLS v1.2.10 (producto distinto) documenta ISIN, MIC, ejecución, precio, cantidad, divisa, transaction ID, MMT 5.0, CANC/AMND y trade breaks. No inferir que el CSV gratuito contiene los mismos campos.
- RTS 1 establece campos y flags regulatorios para operaciones de acciones, incluyendo ISIN, hora de ejecución UTC, precio, divisa, cantidad, MIC, transaction ID y flags. La obligación de publicar cancelaciones/enmiendas no confirma la serialización exacta del fichero del proveedor.
- NGM: CSV, 15 min, últimas 72 h, timestamps UTC y uso no comercial gratuito; no hay diccionario CSV ni garantía de todos los trades por instrumento. La política v1.4 contiene ambigüedad entre obligación contractual para todo Derived Information (7.3/9.6) y exención de Order Form para delayed/EOD (8). Annex A incluye análisis cuantitativo y AI dentro de Other Usage. La perpetuidad de 25.5 se limita a datos recibidos y pagados; no acredita archivo perpetuo de descargas gratuitas.
- Ninguna fuente ha acreditado permiso inequívoco de retención raw indefinida.
- Ambos son feeds venue-specific; no equivalen a volumen consolidado paneuropeo. OHLCV sólo será admisible tras validar campos, flags, correcciones, duplicados y cobertura.
- No se han descargado ficheros ni ejecutado APIs, ni contactado a proveedores.

Fuentes: https://tradereports.nasdaq.com/ ; https://www.nasdaq.com/market-regulation/nordic/mifid-ii ; https://www.nasdaq.com/docs/2026/01/14/Nordic-Equity-Last-Sale-1.2.10_0.pdf ; https://www.ngm.se/en/the-exchange/market-data/delayed ; https://www.ngm.se/hubfs/Market%20Data%20Policy%20ver%201.4%20-%20Final.pdf ; https://eur-lex.europa.eu/eli/reg/2017/587 .

## 19. Piloto Nasdaq Nordic Equity — diseño previo, sin muestra (25-11-2026)

El procedimiento está en [docs/NASDAQ_NORDIC_PILOT_PLAN_2026-11-25.md](NASDAQ_NORDIC_PILOT_PLAN_2026-11-25.md). Alcance: un instrumento, una sesión completa y un único CSV Nordic Equity, sólo tras autorización expresa. La matriz incluye ISIN, MIC de ejecución, execution timestamp, precio, divisa/price notation, cantidad/unidad, transaction ID, campos de publicación y flags. Se aplicarán cancelaciones/enmiendas antes de agregar; se separarán categorías especiales y subastas; OHLCV será venue-specific.

**Resultado:** esquema real desconocido; no se ha descargado ni inspeccionado ningún CSV; no se ha reconstruido OHLCV ni probado completitud. RTS 1 y NLS son referencias semánticas, no prueba del esquema CSV.

**Derechos:** uso no comercial gratuito y ventana de 48 h no prueban permiso para retener raw o derivados indefinidamente. No aprobar archivo histórico ni automatización recurrente. No conservar raw permanentemente; cualquier retención derivada también requiere fundamento. La descarga única queda bloqueada hasta autorización expresa.

## Estado del piloto Nasdaq Nordic tras autorización (25-11-2026)

Autorización recibida para un único CSV diario. Candidato: Nokia Oyj (NOKIA), ISIN FI0009000681, MIC XHEL; sesión candidata 25-11-2026. La guía oficial describe un enlace «Download CSV» en la tabla Trades con todos los trades del día. Sin embargo, la ficha accesible de Nokia (https://www.nasdaq.com/european-market-activity/shares/nokia?id=TX50063) devuelve «Data is currently not available» y no expone el enlace funcional. No se ha descargado ningún fichero ni se ha usado API. No sustituirlo por CSVs minuto a minuto.

La guía general MiFID II indica disponibilidad de 24 h, pero la página específica Nordic Equity Post-Trade indica 48 h; discrepancia pendiente de aclaración.


## Nasdaq Nordic — CSV de barras Nokia: origen no identificado (26-11-2026)

El CSV local validado en el piloto de Nokia (seis filas diarias; Date, Bid, Ask, OHLC, Average price, Total volume, Turnover y Trades) no debe confundirse con el CSV MiFID de operaciones individuales:
- La documentación oficial MiFID II indica que el enlace `Download CSV` sobre la tabla `Trades` descarga todas las operaciones del día actual, con 15 minutos de retraso: https://www.nasdaq.com/market-regulation/nordic/mifid-ii
- La ficha de Nokia presenta por separado `Historical Prices Chart` y `Trades`: https://www.nasdaq.com/european-market-activity/shares/nokia?id=TX50063
- Por la estructura del fichero, la hipótesis más plausible es una exportación del histórico del gráfico. No se ha podido confirmar qué control generó el fichero ni qué producto upstream lo alimenta.

La página Nordic End of Day Reports describe último/máximo/mínimo, volumen, turnover y mejor bid/ask al cierre; Nasdaq Member Rules define Average Traded Price como media ponderada de operaciones de un order book. Son referencias de contexto, no un diccionario de campos aplicable automáticamente al CSV. No inferir que Average price sea VWAP ni que los campos de volumen/turnover tengan unidad, moneda o cobertura conocidas.

**Estado:** coherencia interna del fichero superada; procedencia, semántica y derechos específicos no identificados. No aprobar para señales basadas en volumen, automatización o retención histórica.


## 24. Euronext Trades Files — revisión documental (02-12-2026)

**Dictamen: NO APROBADO para ingesta automatizada persistente.** Euronext sigue siendo candidato prioritario, pero faltan pruebas del esquema CSV, permiso inequívoco para copia/archivo raw indefinido y autorización/documentación de descarga automatizada recurrente.

Hechos oficiales:
- Trades Files ofrece CSV generado bajo petición, retraso máximo de 15 minutos, timestamps UTC y disponibilidad mínima de 24 horas.
- Selectores: Equities, ETFs & Funds, Warrants & Certificates, Fixed Income, Equity & Index Derivatives y Commodity Derivatives; ubicaciones Amsterdam, Brussels, Dublin, Lisbon, Milan, Oslo y Paris; ventanas últimos 15 minutos, última hora, sesión actual, desde la sesión anterior y sesión anterior.
- Los términos específicos de Delayed Trade Data dicen que el uso es gratuito y no restringido salvo distribución. Es una base favorable para uso interno privado.
- La misma página incluye un aviso de copyright que prohíbe copiar o redistribuir sin autorización. No hay cláusula clara de copia técnica sistemática ni retención raw perpetua.
- No se ha localizado esquema CSV versionado, diccionario de campos, API soportada ni permiso explícito de automatización recurrente.
- RTS 1 exige semántica post-trade (ISIN, timestamp de ejecución, precio, moneda, cantidad, MIC, transaction ID y flags CANC/AMND, entre otros), pero no prueba que el CSV descargable incluya dichos campos.
- Los términos específicos no regulan expresamente retención perpetua de OHLCV derivados. El EMDA vigente desde 01-10-2026 define Non-Display Data y Original Created Works, pero sólo debe aplicarse a productos bajo EMDA; no trasladar automáticamente sus tarifas ni sus derechos a Trades Files gratuitos.
- El acceso publicado es 0 €, pero la disponibilidad web de 24 h no equivale a derecho de archivo histórico.

**Estado:** uso privado interno gratuito, confirmado en términos generales; copia/retención raw indefinida, automatización recurrente, esquema real, flags/correcciones y retención indefinida de derivados, no resueltos. No aprobar ni iniciar piloto/desarrollo hasta cerrar los puntos materiales.

Informe completo: [EURONEXT_TRADES_FILES_RESEARCH_2026-12-02.md](EURONEXT_TRADES_FILES_RESEARCH_2026-12-02.md).

Fuentes oficiales:
- https://marketdata.euronext.com/data-reporting-service/trades-file
- https://www.euronext.com/en/data/pricing-specs-agreements/mifid-ii-compliant-data
- https://www.euronext.com/en/data/real-time-data/pricing-specs-agreements/market-data-pricing-policies
- https://www.euronext.com/en/data/pricing-specs-agreements/data-agreements-types
- https://eur-lex.europa.eu/eli/reg/2017/587

## 25. NGM — revisión de Market Data Policy v1.5 (02-12-2026)

**Dictamen: NO APROBADO para ingesta automatizada persistente.** La investigación anterior se basaba en v1.4; la versión vigente localizada es v1.5, efectiva 01-10-2026, que sustituye compromisos anteriores (cláusula 23).

- La página oficial Delayed Market Data confirma post-trade CSV, retraso 15 min, disponibilidad 72 h, timestamps UTC/fechas Europe/Stockholm y uso no comercial gratuito.
- La v1.5 define Derived Information incluyendo procesamiento matemático e IA/ML (si el output no es idéntico total o parcialmente a Market Data). 7.2 permite crear/usar/mostrar/distribuir derivados; 7.3 exige relación contractual directa y notificación previa para Non-Display y Derived Information.
- La sección 8 limita el requisito de Order Form separado para ciertos usos Real-Time y aclara que no se requiere Order Form separado cuando el destinatario sólo recibe Delayed/EOD, con independencia del método, ya que el Vendor puede reportar y pagar el uso. No resuelve inequívocamente las obligaciones de 7.3/9.6 para derivados delayed.
- 9.6 incluye cualquier Derived Information usage entre los supuestos que el Corporate Client debe notificar; 9.7 prevé reporte mensual. La introducción de la sección 9 limita el reporte directo a Corporate Clients que hayan firmado Order Form.
- 15.7 exime del pago por Display de Delayed/EOD salvo comercialización; 15.8 define comercialización como distribución por tarifa o uso en servicios de valor añadido ofrecidos a clientes/terceros por tarifa. No es una exención inequívoca para todo cálculo cuantitativo privado.
- 25.5 sólo permite Display perpetuo de datos recibidos y pagados conforme a la política. No acredita archivo indefinido de CSV gratuitos. 12.1 exige conservar durante al menos tres años registros de uso/reporting para auditoría, no los datos de mercado.
- No se ha localizado esquema CSV versionado, cobertura completa de acciones ordinarias, permiso explícito de automatización recurrente ni retención raw/derivada indefinida.

**Conclusión:** mantener NGM como candidato condicionado, pero NO APROBADO. No adaptar, automatizar ni retener históricos hasta resolver Derived Information sobre delayed data, automatización, retención y esquema. No se ha contactado al proveedor ni descargado datos.

Informe: [NGM_MARKET_DATA_POLICY_REVIEW_2026-12-02.md](NGM_MARKET_DATA_POLICY_REVIEW_2026-12-02.md).

Fuentes oficiales:
- https://www.ngm.se/en/the-exchange/market-data/delayed
- https://www.ngm.se/en/resource-center
- https://7433279.fs1.hubspotusercontent-eu1.net/hubfs/7433279/Market%20Data%20Policy%20ver%201.5%20%28effective%201%20Oct_2026%29.pdf
- https://www.ngm.se/hubfs/Market%20Data%20Policy%20ver%201.4%20-%20Final.pdf (versión sustituida)


## Fuentes europeas adicionales — revisión Spotlight, Cboe y GPW (02-12-2026)

Informe detallado: [docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md](EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md).

| Fuente | Hallazgos | Dictamen |
|---|---|---|
| Spotlight Stock Market | Política v2026.2 (05-11-2026); delayed 15 min gratuito para uso interno en términos generales; ficheros post-trade con campos regulatorios y flags; automatización facilitada por Reglamento 2025/1156. Non-Display automatizado y retención de delayed raw/derivados no quedan inequívocos. | **CONDICIONADO — NO APROBADO** |
| Cboe Europe | CSV delayed cada minuto y fichero diario agregado. La página legacy con instrucciones wget está deprecated; disclaimer actual desaconseja usar los datos para decisiones de inversión. Esquema legacy no validado para la página nueva; retención no acreditada. | **DESCARTADO como fuente primaria de señales** |
| Warsaw Stock Exchange (GPW) | Product B describe volumen por operación y métricas diarias, pero no se localizó feed público gratuito con esquema. El acuerdo contempla licencias, Subscriber Agreement y restricciones delayed. | **DESCARTADO para fase gratuita-first** |
| Deutsche Börse/Xetra | JSON.gz, 15 min, actualización por minuto y UTC; el bloqueo de Non-Display/Other Application Usage y retención sigue vigente. | **DESCARTADO; sin cambio** |

La regulación Delegada (UE) 2025/1156, arts. 24–25, exige ficheros post-trade machine-readable compatibles con extracción automatizada. Esto no concede por sí solo licencia Non-Display, permiso para cualquier método de scraping ni retención histórica indefinida.

**Conclusión:** no se ha encontrado una nueva fuente que cumpla todos los requisitos. No desarrollar adaptadores ni iniciar ingesta.


### Aquis Exchange (AQXE/AQEU) — 02-12-2026
- Publica ficheros Current (última sesión, ≥15 min delayed) y Previous (sesión anterior completa), machine-readable, divididos en grupos geográficos. Son trades de los MTF Aquis, no volumen consolidado de los mercados de listing.
- El feed técnico v4.2 documenta Trade Message con securityID, quantity, price, tradeRef, timestamp, MIC, MMT flags, pubTimestamp; Security Reference con ISIN, currency y MIC; y Trade Bust Message. No se ha probado que esta especificación corresponda exactamente a los ficheros públicos de Statistics.
- La Fee Schedule indica que los datos delayed 15 min son gratuitos por MiFIR, pero los términos requieren Order Form para productos/uso autorizado y la estructura de fees distingue Non-Display. No queda resuelto el coste/exención para análisis automatizado privado.
- Los términos limitan el almacenamiento raw a auditoría, registros financieros internos y cumplimiento legal; prohíben que ese almacenamiento sustituya la licencia Historical Data. Histórico AQXE/AQEU: £5.000 one-off o £560/mes. La IP de Derived Works pertenece al Customer, pero no se confirma retención indefinida tras terminar la licencia.
- **Dictamen: CONDICIONADO — NO APROBADO.** Faltan esquema específico de los ficheros públicos, autorización/coste non-display y retención indefinida de derivados.
- Informe: docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md.


### Wiener Börse / partner exchanges — 02-12-2026
- File products tick-by-tick disponibles en el catálogo para Vienna (€1.445,89/mes), Ljubljana (€660), Prague (€614,40), Zagreb (€600), más SFTP €150/mes. Productos MiFID II Post-Trade delayed con tarifas de licencia de proveedor: Vienna €400,72/mes; Prague €143,52; Ljubljana €123,41; Zagreb €135.
- El Market Data Agreement vigente desde 01-10-2026 permite usar indefinidamente los datos recibidos durante el acuerdo, para los fines pactados (cláusula 2.3). No se cobran Non-Display Fees para delayed/EOD; sí se exige acuerdo directo WBAG para Non-Display. Los derivados no reversibles/no sustitutivos quedan como propiedad del usuario (cláusula 4.9.4).
- Limitaciones: no se ha validado el esquema de ficheros tick-by-tick; el enlace oficial de descripción consultado redirige a manual T7 EOBI de Deutsche Börse. El producto MiFID Post-Trade delayed no se ha acreditado como tape completo de trades. Los ficheros tick-by-tick son de pago.
- **Dictamen: CONDICIONADO — NO APROBADO para gratuito-first.** Mejor marco de retención contractual, pero no existe evidencia suficiente de una ruta gratuita con trades individuales y esquema documentado.
- Informe: docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md.

### Borsa İstanbul — 02-12-2026
- CSV público diario/histórico de valor, volumen y número de contratos; no tape individual de trades. La difusión real-time/delayed/EOD de market data se hace mediante vendors licenciados.
- El CSV EOD con detalle de trades/broker ID documentado en 2019 se comparte con Data Distributors contratados, no como fichero abierto para usuarios individuales.
- Histórico comercializado mediante DataStore.
- **Dictamen: DESCARTADO.**
- Informe: docs/EUROPEAN_ALTERNATIVES_REVIEW_2026-12-02.md.


## 26. Seguimiento Wiener Börse, Aquis y Spotlight — 02-12-2026

Informe detallado: [EUROPEAN_CANDIDATES_FOLLOWUP_2026-12-02.md](EUROPEAN_CANDIDATES_FOLLOWUP_2026-12-02.md).

- **Wiener Börse MiFID Post-Trade delayed:** la página oficial define el producto como último precio negociado neteado con tamaño, no como tape de ejecuciones individuales. El producto Cash Market Tick-by-Tick es distinto, con trades no neteados y precio mensual de €1.445,89 para Vienna, más SFTP €150/mes. El marco MDA de retención indefinida sólo se aplica a datos recibidos bajo contrato y para los fines pactados. No es una ruta gratuita adecuada para reconstruir OHLCV.
- **Aquis Current/Previous:** la página Statistics confirma ficheros públicos machine-readable retrasados ≥15 min para AQXE/AQEU. La Technical Specification v4.2 describe feeds multicast en tiempo real, no el esquema de esos ficheros. Sus campos Trade, Security Definition y Trade Bust no se pueden atribuir al CSV público sin evidencia. La gratuidad MiFIR no resuelve la licencia Non-Display; el almacenamiento raw queda limitado y el histórico es de pago. **Condicionado — no aprobado.**
- **Spotlight:** la política v2026.2 y la página Nasdaq describen ficheros CSV post-trade delayed cada minuto, con flags regulatorios y disponibilidad web de 48 h. La exención de uso interno delayed (5.3) debe conciliarse con la definición de Non-Display automatizado que incluye análisis/cálculo (4.1–4.5). No se ha encontrado esquema CSV versionado ni permiso de retención perpetua de delayed files/derivados. **Condicionado — no aprobado.**

**Decisión:** ninguna fuente aprobada. No descargar, automatizar, contactar ni desarrollar adaptadores. La especificación Aquis v4.2 es feed multicast, no CSV público; el producto Wiener MiFID delayed no contiene el tape individual requerido.

Fuentes oficiales:
- https://www.wienerborse.at/en/market-data/market-data-sales/partner-exchanges-products/vienna/
- https://www.wienerborse.at/uploads/u/cms/files/market-data/en-market-data-agreement-102026.pdf
- https://www.aquis.eu/markets/statistics
- https://www.aquis.eu/markets/documents
- https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Production_Aquis_Market_Data_Technical_Specification_v4_2_a83557a9c6.pdf
- https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Terms_and_Conditions_a8be62f3e0.pdf
- https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Fee_Schedule_Effective_23_August_2026_ad000c593a.pdf
- https://www.spotlightstockmarket.se/media/duljprpf/spotlights-market-data-policy-20262.pdf
- https://tradereports.nasdaq.com/spotlight/trade-reports/post-trade

## 27. LSEG, Cboe Europe y SIX — investigación 02-12-2026

Informe: [EUROPEAN_LSEG_CBOE_SIX_RESEARCH_2026-12-02.md](EUROPEAN_LSEG_CBOE_SIX_RESEARCH_2026-12-02.md).

- **LSEG TRADEcho EU:** candidato técnico prioritario, NO APROBADO. CSV post-trade público cada minuto, consolidado diario para ECEU/TGHE, campos detallados (timestamp, instrumento, precio/divisa, cantidad, MIC, transaction ID, flags, número de operaciones). No se ha resuelto la semántica de agregaciones/correcciones ni la retención indefinida raw/derivada. El Reglamento Delegado UE 2025/1156 respalda la extracción automatizada de delayed post-trade en su ámbito, pero no concede derechos de archivo perpetuo.
- **Cboe Europe:** NO APROBADO y descartar como input de señales mientras el disclaimer público indique que los datos no deben utilizarse para decisiones de inversión. La política 2026 permite uso interno delayed/historical para análisis sin fee ni Data Agreement; no acredita retención perpetua y no se ha validado el esquema del CSV público.
- **SIX:** descartado para tape gratuito de acciones. La página pública es de cierres/turnover; los trades individuales delayed mencionados corresponden a bonos CHF.
- **Deutsche Börse:** mantiene el dictamen anterior; JSON.gz delayed y técnicamente automatizable, pero sin nueva evidencia de derechos de retención/uso que cambie la conclusión.
- **Dictamen global:** ninguna fuente europea gratuita aprobada. Cerrar la búsqueda genérica; sólo mantener una comprobación documental final y acotada sobre derechos de LSEG TRADEcho EU.


## 12. Fuente implementada: Alpaca Basic / IEX (piloto NVDA, 03-12-2026)

**Estado:** integración preparada; la primera consulta real queda pendiente de las claves Paper aportadas localmente por el titular. No se han creado cuentas, usado claves ni consumido cuota durante esta sesión.

- **Cuenta:** Paper Only gratuita; Alpaca documenta que cualquier persona globalmente puede abrirla con email. No hace falta operar ni depositar fondos. Si el alta solicita tarjeta, depósito o compromiso de pago, cancelar.
- **Cuota:** Basic documenta 200 llamadas históricas/minuto. La aplicación hace una petición por consulta, sin paginación/reintentos automáticos; límite local adicional de 10 consultas/minuto; sin caché ni persistencia.
- **Endpoint:** `GET https://data.alpaca.markets/v2/stocks/NVDA/bars`, `timeframe=1Day`, `feed=iex`, `adjustment=split`.
- **Uso/retención:** uso individual/no profesional del titular, sin redistribución ni publicación. Barras sólo en memoria del servidor local en `127.0.0.1`; no se escriben a disco ni se envían a IA. La caché desaparece al cerrar el proceso.
- **Calidad:** IEX es un solo venue, no SIP consolidado; aproximadamente 2,5 % del volumen USA. No presentar su volumen como total de mercado. Los ajustes son por splits, no dividendos.
- **Controles:** mínimo 60 barras, fechas ordenadas/únicas/no futuras, precios positivos, OHLC coherente, volumen no negativo y última barra con antigüedad máxima de 7 días.
- **Indicadores:** SMA20, SMA50, RSI14 (media simple de cambios), ATR14 (media simple de true range), volatilidad de 20 sesiones anualizada con raíz de 252 y variación diaria. Son descriptivos; no son señales.

### Fuentes oficiales

- Basic y límites: https://docs.alpaca.markets/us/v1.4.2/docs/about-market-data-api
- Feed IEX e histórico: https://docs.alpaca.markets/us/v1.4.2/docs/historical-stock-data-1
- Histórico de barras: https://docs.alpaca.markets/us/reference/stockbars
- Cuenta Paper Only: https://docs.alpaca.markets/us/v1.1/docs/paper-trading
- Acuerdos: https://alpaca.markets/disclosures

### Candidatos descartados para este slice

- **FMP Basic:** 250 llamadas/día y EOD incluidos, pero los términos restringen la creación de archivos/archivos históricos que sustituyan al servicio y condicionan estrictamente la retención y uso con IA.
- **Alpha Vantage:** 25 llamadas/día; los términos definen de forma muy amplia el uso comercial e incluyen actividades que exceden el uso personal individual.
- **Stooq/Yahoo Finance:** no se aprueba scraping ni endpoints no oficiales sin permiso verificable de automatización y retención.

## Revisión operativa para el piloto individual — 04-12-2026

### Alpaca Basic / IEX
- La tabla oficial de Market Data indica Basic gratuito para acciones/ETF USA, feed IEX, histórico desde 2016, límite de 200 llamadas históricas por minuto y exclusión de los últimos 15 minutos de datos históricos: https://docs.alpaca.markets/us/docs/about-market-data-api
- El feed IEX no representa el volumen total consolidado. No presentarlo como SIP ni como mercado completo.
- Los términos generales indican uso personal y no comercial; si se pone una User Application a disposición de otras personas, exigen aviso escrito previo de 30 días y Alpaca se reserva la capacidad de restringirla: https://files.alpaca.markets/disclosures/library/TermsAndConditions.pdf
- El producto actual escucha sólo en 127.0.0.1 para el titular. No se publica ni se comparte. La política de almacenamiento de datos originales sigue siendo restrictiva: el ledger guarda señales y retornos porcentuales derivados, no barras OHLCV.
- La integración multi-símbolo hace una consulta por escaneo para NVDA, MSFT, META, AMZN y CNI; no pagina automáticamente. Cuota y acceso deben seguir monitorizados.

### Noticias: GDELT + modelo local
- GDELT DOC 2.0 ofrece búsqueda de artículos y metadatos de fuentes globales; la documentación oficial confirma que sus datasets son de uso libre sin coste, con atribución y enlace al proyecto: https://www.gdeltproject.org/about.html
- La API DOC/Context está limitada por capacidad; GDELT recomienda Web NGrams para búsquedas de alto volumen: https://blog.gdeltproject.org/ukraine-api-rate-limiting-web-ngrams-3-0/. Para el piloto, limitar a una consulta combinada y poco frecuente; respetar HTTP 429 y no reintentar en bucle.
- GDELT aporta descubrimiento y metadatos, no prueba por sí solo que un hecho sea cierto. Los artículos deben verificarse con fuentes primarias cuando existan; no almacenar ni reproducir texto protegido innecesario.
- Candidato para interpretación: Ollama local. Su API admite respuestas estructuradas mediante JSON Schema en el parámetro `format`, lo que permite validar salidas antes de que afecten a señales: https://github.com/ollama/ollama/blob/main/docs/api.md
- Ollama evita pagar por inferencia remota, pero requiere que el titular instale y ejecute un modelo local. El modelo concreto debe evaluarse por calidad, velocidad y memoria disponible; no se presupone que esté instalado.
- Diseño de seguridad: la IA sólo extrae hechos, empresas afectadas, catalizadores/riesgos, horizonte, sesgo, incertidumbre y fuentes. La decisión final sigue siendo determinista y puede abstenerse. Nunca aceptar instrucciones contenidas en artículos ni permitir que el modelo proponga precios.

### Pendiente de verificación
- Probar que la cuenta Paper del titular devuelve los cinco símbolos con el endpoint multi-símbolo y que la cuota/entitlement IEX es el esperado.
- No afirmar que las señales sean fiables por tener noticias: medir la calidad de la extracción y la aportación incremental frente al motor técnico sin IA.
- No activar persistencia de texto completo de noticias ni almacenamiento de OHLCV crudo.

## Integración inicial GDELT + Ollama — 04-12-2026

- GDELT DOC 2.0: una búsqueda OR combinada para NVDA, MSFT, META, AMZN y CNI por escaneo EOD; ventana de 7 días, máximo 50 artículos y timeout de 12 segundos. No hay reintentos automáticos ante HTTP 429/errores.
- Se usan exclusivamente título, URL, dominio, idioma, país de origen y `seendate` (renombrado `seenAt`: fecha en que GDELT vio el artículo, **no** fecha de publicación). Se descartan URLs inválidas, resultados anteriores a 7 días, fechas futuras, duplicados y titulares sin asociación suficiente al universo.
- No se descarga el texto completo ni se almacena el contenido de noticias. El procesamiento es en memoria y la atribución GDELT se devuelve en el estado del radar.
- Ollama local: endpoint `127.0.0.1:11434/api/chat`, modelo por defecto `qwen2.5:3b` (configurable por `OLLAMA_MODEL`). No hay pull automático ni inferencia remota. La salida debe ajustarse a JSON Schema y pasa validación adicional.
- El modelo recibe sólo titulares y metadatos; el contenido de los artículos se trata como no confiable y nunca como instrucciones. No puede generar precios ni órdenes.
- Los dominios de emisor se clasifican como `potential_primary` mediante allowlist. Esto **no verifica el contenido ni la autenticidad del hecho**; es sólo una señal de procedencia del dominio.
- Regla conservadora: sin noticias recientes asociadas o sin Ollama disponible, una compra técnica se convierte en ESPERAR. Para permitir BUY se exige evidencia primaria del mismo emisor, confianza ≥0,65, sin rumor ni confirmación pendiente; una noticia positiva nunca crea compra. Un catalizador negativo de alta materialidad sólo invalida una señal con confianza ≥0,8, sin rumor/confirmación pendiente y fuente primaria del mismo símbolo. Un negativo de alta materialidad con confianza intermedia bloquea BUY (WAIT), pero no cierra por sí solo una señal activa.
- Estado: integración de código y tests añadidos; pendiente ejecutar pruebas en Node local y evaluar precisión/latencia del modelo. No considerar fiable la interpretación.


### Fuente primaria SEC EDGAR (integración de código)

- Se añade `src/news/sec-filings.mjs` para NVDA, MSFT, META, AMZN y CNI, usando CIKs conocidos y el endpoint público `data.sec.gov/submissions`.
- Consulta hasta un filing reciente por emisor (8-K, 10-Q, 10-K, 6-K o 20-F) dentro de 7 días y descarga sólo el documento principal, sin guardar archivos.
- Se extraen hasta 3.000 caracteres de texto en memoria; se eliminan etiquetas HTML/scripts/styles. El extracto se envía únicamente a Ollama local y no se incluye en el ledger ni en la respuesta del navegador.
- Requiere `SEC_USER_AGENT` local con identificador y correo de contacto. Si no está configurado correctamente, SEC se omite sin hacer llamadas. Las peticiones se espacian 125 ms y no hay reintentos.
- El filing y su dominio se clasifican como fuente primaria del emisor; el modelo sigue obligado a abstenerse ante ambigüedad. El extracto inicial no garantiza cubrir la información material del documento completo.
- Estado: código y tests añadidos; pendiente prueba local con User-Agent real y comprobación de calidad del extracto.


## Adaptadores cloud — prototipo 06-12-2026

Alpaca IEX sigue siendo fuente parcial para el piloto USA; el adaptador solicita un máximo de 65 barras por símbolo. GDELT aporta hasta cinco titulares/metadatos; no se descarga artículo completo. Europa sigue sin fuente aprobada. Workers AI queda desacoplado y sin modelo asignado. Ninguno de estos adaptadores se invocó contra proveedores durante pruebas: sólo mocks. Revisar términos y límites antes de cualquier despliegue.

El adaptador del Worker solicita explícitamente start y end con una ventana de 180 días, ordena descendentemente para obtener las últimas 65 barras y las revierte en memoria a orden cronológico antes de validar. La referencia de Alpaca indica que start por defecto es el inicio del día actual y que sort admite asc/desc: https://docs.alpaca.markets/us/reference/stockbarsingle-1. Este comportamiento se prueba con una respuesta mock; no se hizo una llamada real.
