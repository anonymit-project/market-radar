# Seguimiento documental: Wiener Börse, Aquis y Spotlight — 02-12-2026

## Dictamen ejecutivo

**Ninguna de las tres fuentes queda aprobada para Market Radar.** La revisión concreta aclara parte de las dudas técnicas, pero no encuentra una solución gratuita que combine tape de operaciones individuales, automatización, uso cuantitativo privado y retención indefinida.

| Candidato | Operaciones individuales en la oferta pública/delayed | Esquema | Derechos y retención | Dictamen |
|---|---|---|---|---|
| Wiener Börse MiFID Post-Trade delayed | **No**: último precio negociado neteado y tamaño | No aplica como tape individual | Marco de retención contractual favorable, pero sólo para datos recibidos y fines contratados | **Descartado como solución técnica gratuita** |
| Aquis Current/Previous | La página ofrece ficheros post-trade, pero no se ha vinculado un esquema concreto de esos ficheros | La especificación v4.2 es del feed multicast, no del fichero público | Delayed gratuito por MiFIR no resuelve Non-Display; raw limitado y archivo histórico de pago | **Condicionado — no aprobado** |
| Spotlight delayed post-trade | La oferta declara datos post-trade y flags regulatorios completos; falta diccionario técnico de CSV | Sin esquema CSV versionado localizado | Ambigüedad entre exención delayed interno y Non-Display; retención indefinida no concedida | **Condicionado — no aprobado** |

## 1. Wiener Börse — producto MiFID Post-Trade delayed

### Hechos confirmados

La página oficial de productos de Wiener Börse define el producto MiFID II Post-Trade como **el último precio negociado (netted) con el tamaño de la orden**, más información básica (fecha de listing, dividendos, reference price, estado del libro, suspensiones, resumen del libro y noticias). No lo describe como una lista de cada ejecución con timestamp, precio y cantidad.

Esto lo diferencia de los productos de fichero **Cash Market Tick-by-Tick**, que la página comercial describe como datos de instrumentos concretos negociados en Wiener Börse, con libro agregado y trades no neteados. Esos productos son productos separados de pago; la página de productos no aporta una especificación utilizable del fichero en la documentación consultada.

El catálogo oficial de contratos contiene muestras y descripciones tick-by-tick para Vienna, Prague, Ljubljana y Zagreb. No se debe trasladar a los ficheros el esquema de otros protocolos: el enlace de descripción de Vienna consultado en la investigación previa resolvía a un manual T7 EOBI de Deutsche Börse, no a una especificación WBAG inequívoca.

### Derechos y coste

El Market Data Agreement v2.00 (01-10-2026):
- exige acuerdo directo con WBAG para Non-Display;
- permite usar indefinidamente los datos recibidos durante la vigencia del acuerdo, para los fines contractualmente acordados (cláusula 2.3);
- establece que WBAG no reclama derechos sobre derivados no reversibles y no sustitutivos creados conforme al acuerdo (4.9.4);
- el Annex 1 no cobra Data Fees de Display por delayed/EOD; esto no elimina el requisito contractual de Non-Display.

La lista vigente fija el producto MiFID Post-Trade delayed en Vienna en €400,72/mes (licencia de producto/proveedor), Prague €143,52, Ljubljana €123,41 y Zagreb €135. El producto tick-by-tick de Vienna figura a €1.445,89/mes, más €150/mes de acceso SFTP. Estos precios son los publicados en el Annex 1 y no constituyen una oferta individual confirmada.

### Dictamen

**Descartado como vía técnica para reconstruir OHLCV individual mediante MiFID delayed.** El producto no publica el tape completo; publica el último precio neteado. El tick-by-tick sí parece ser el producto técnicamente pertinente, pero es de pago y su esquema/rights deben validarse por separado. La retención contractual favorable no compensa la ausencia de granularidad en la oferta delayed.

## 2. Aquis Exchange — Current/Previous y especificación

### Ficheros públicos Current/Previous

La página Statistics confirma:
- Current: fichero de la última sesión, con retraso de al menos 15 minutos;
- Previous: fichero completo de la sesión anterior;
- formato descrito como machine-readable;
- AQXE: cuatro ficheros por grupos geográficos;
- AQEU: tres ficheros por grupos geográficos.

Los ficheros son transparencia post-trade de AQXE/AQEU, es decir, operaciones publicadas por los MTF de Aquis. No representan todas las ejecuciones del mercado de listing ni el volumen consolidado paneuropeo.

### Qué especifica realmente v4.2

La documentación pública enlazada desde Documents identifica la **Aquis Market Data Technical Specification v4.2 (August 2026)**. Su introducción dice que describe feeds de market data por IP multicast: feeds de órdenes/trades en tiempo real, snapshots y replay. No afirma que sea la especificación de los ficheros descargables Current/Previous de Statistics.

Para el feed multicast, v4.2 sí documenta:
- Trade Message: securityID, tradeType, quantity, execution price, orderRef, tradeRef, timestamp, segment MIC, binary MMT flags, mdFlags y publication timestamp;
- Security Definition: securityID, UMTF code, ISIN, trading currency y MIC del mercado de listing;
- Trade Bust Message: referencia al trade anulado, precio, cantidad, timestamp y MMT flags;
- tradeRef y orderRef únicos por día;
- tipos de trade y reglas de inclusión estadística (CLOB, MaC, LIS Cross, Benchmark Cross, AoD y AVM).

Esto es evidencia sólida de que el **feed** contiene información apta para construir estadísticas con reglas específicas. No acredita que esos mismos campos, mensajes de bust ni la misma granularidad estén serializados en los CSV públicos. Tampoco se ha localizado una especificación separada de esos ficheros públicos.

### Derechos y retención

La Fee Schedule efectiva 23-08-2026 indica que los datos retrasados al menos 15 minutos están disponibles gratuitamente en cumplimiento de MiFIR. Pero:
- los Terms and Conditions vinculan los derechos de uso a productos, venues, timing y usos autorizados en Order Form;
- definen Non-Display e incluyen cálculos/algoritmos que producen decisiones de trading;
- el marco de licencias contempla categorías y tarifas Non-Display; el acceso público gratuito no demuestra que un pipeline automatizado personal esté exento;
- la cláusula 3.2.3 sólo permite backup/almacenamiento raw para auditoría, registros financieros internos y cumplimiento legal, y prohíbe usarlo como sustituto de una licencia Historical Data;
- Historical Data AQXE/AQEU se tarifa en £5.000 one-off o £560 rolling monthly;
- la propiedad intelectual de Derived Works pertenece al Customer, pero no se concede expresamente retención perpetua de esos derivados tras terminar la licencia.

### Dictamen

**CONDICIONADO — NO APROBADO.** La especificación v4.2 resuelve el contenido del feed multicast, no el del CSV público. Sigue sin acreditarse que el acceso delayed gratuito autorice Non-Display cuantitativo automatizado, ni la retención indefinida de derivados. No descargar los ficheros ni iniciar un adaptador.

## 3. Spotlight Stock Market — delayed post-trade

### Datos y formato

La política vigente es v2026.2, efectiva 05-11-2026. Define productos delayed a 15 minutos y describe Spotlight Equity Level 1/2 y Last Sale como post-trade price data con identificadores de instrumento/venue, MMT flags, timestamps de ejecución y publicación, trade types y price notations.

La sección 5.4 declara que los ficheros post-trade disponibles en la web contienen todos los campos relevantes para transparencia post-trade, incluidos los flags. La página Nasdaq Post-Trade Reports describe ficheros CSV machine-readable, generados cada minuto durante la sesión, con retraso de 15 minutos y disponibilidad de 48 horas, para Nasdaq Nordic y Spotlight.

No se ha localizado un diccionario CSV versionado que confirme las columnas exactas, el formato de ISIN/MIC, transaction ID, divisa, cantidad, CANC/AMND y la serialización de las correcciones. La afirmación regulatoria de que el fichero contiene campos relevantes no sustituye una especificación técnica ni una prueba de completitud.

### Non-Display y uso cuantitativo privado

La política contiene dos disposiciones que deben leerse conjuntamente:
- sección 5.3: el uso interno de los productos delayed elegibles, sin distribución externa, no es fee-liable;
- secciones 4.1–4.2: Non-Display incluye el acceso/uso automatizado por una máquina y cita expresamente cálculos, análisis y gestión de riesgos;
- sección 4.5: Non-Display es fee-liable independientemente de que el sistema esté en cloud, datacenter o escritorio;
- sección 4.4 excluye de Non-Display cálculos que únicamente habilitan una pantalla, pero indica que puede aplicar una licencia de derivados.

La política no aclara expresamente si la exención de uso interno delayed de 5.3 prevalece sobre la clasificación general de análisis automatizado como Non-Display. Por prudencia no se interpreta esa tensión a favor del uso automatizado gratuito.

La sección 5.4 permite acceso gratuito en la web conforme a MiFIR, pero no otorga por sí sola una licencia de archivo/automatización. La política define Historical Data como datos archivados por el proveedor de periodos anteriores al día hábil previo; la sección 6.1 permite guardar y procesar **Spotlight Historical Data** para uso interno. No extiende expresamente ese derecho a los ficheros delayed gratuitos descargados de la web.

### Retención

No se ha encontrado concesión expresa de retención indefinida de delayed raw files. Tampoco se ha encontrado una cláusula que garantice retención indefinida de OHLCV derivados de esos ficheros gratuitos. El periodo de 48 horas de la página de Nasdaq es disponibilidad de los ficheros, no licencia de archivo local.

### Dictamen

**CONDICIONADO — NO APROBADO.** Spotlight es técnicamente prometedor: CSV delayed cada minuto, campos post-trade y flags declarados. Sin embargo, faltan esquema verificable, permiso inequívoco para Non-Display cuantitativo automatizado y derechos de retención indefinida. No descargar ficheros ni automatizar.

## 4. Conclusión global y decisión

No se ha encontrado una fuente aprobable:
- Wiener Börse MiFID Post-Trade delayed no ofrece trades individuales completos; tick-by-tick es producto de pago.
- Aquis publica ficheros delayed, pero la especificación rica es la del feed multicast, no la del fichero público; Non-Display y retención siguen sin cerrar.
- Spotlight ofrece la mejor descripción pública de delayed post-trade CSV, pero no resuelve la tensión Non-Display/uso interno ni el archivo perpetuo.

**Resultado: ninguna fuente aprobada.** Mantener los tres candidatos bloqueados; no desarrollar adaptadores ni iniciar ingesta. El objetivo gratuito-first no puede darse por cumplido con la evidencia actual.

## Fuentes oficiales

### Wiener Börse
- Productos de mercado Vienna, incluido MiFID Post-Trade y Cash Market Tick-by-Tick: https://www.wienerborse.at/en/market-data/market-data-sales/partner-exchanges-products/vienna/
- Contracts & Documents: https://www.wienerborse.at/en/market-data/market-data-sales/contracts-documents/
- Market Data Agreement v2.00, effective 01-10-2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/en-market-data-agreement-102026.pdf
- Annex 1 Product and Price List, effective 01-10-2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/en-annex1-market-data-agreement-102026.pdf

### Aquis
- Statistics / Current & Previous trade transparency: https://www.aquis.eu/markets/statistics
- Documents / Technical Specifications: https://www.aquis.eu/markets/documents
- Market Data Technical Specification v4.2, August 2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Production_Aquis_Market_Data_Technical_Specification_v4_2_a83557a9c6.pdf
- Market Data Terms and Conditions, effective 23-08-2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Terms_and_Conditions_a8be62f3e0.pdf
- Market Data Fee Schedule, effective 23-08-2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Fee_Schedule_Effective_23_August_2026_ad000c593a.pdf

### Spotlight
- Market Data Policy v2026.2, effective 05-11-2026: https://www.spotlightstockmarket.se/media/duljprpf/spotlights-market-data-policy-20262.pdf
- Delayed Post-Trade Reports: https://tradereports.nasdaq.com/spotlight/trade-reports/post-trade
- Spotlight Market Data: https://spotlightstockmarket.com/en/trading-members/market-data/

## Limitaciones y restricciones respetadas

Investigación documental pública. No se han descargado ficheros de mercado, inspeccionado CSV, creado cuentas, ejecutado APIs, consumido cuotas, contactado proveedores ni desarrollado adaptadores. No se ha emitido dictamen jurídico. Los campos del feed Aquis v4.2 no se atribuyen a los ficheros públicos Current/Previous.
