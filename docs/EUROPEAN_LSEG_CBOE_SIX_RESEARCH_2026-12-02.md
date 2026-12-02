# Investigación de fuentes europeas adicionales — LSEG, Cboe y SIX (02-12-2026)

## Dictamen ejecutivo

**No se ha identificado una fuente europea gratuita que cumpla de forma demostrada todos los requisitos de Market Radar. Ninguna fuente queda aprobada.**

La búsqueda documental ha identificado dos candidatos técnicamente relevantes que no estaban suficientemente caracterizados en los informes anteriores:

1. **LSEG Delayed Market Data / TRADEcho EU — candidato técnico prioritario, NO APROBADO.** Es la evidencia pública más sólida encontrada de un flujo delayed de post-trade con CSV automatizable y campos transaccionales. Los derechos de uso interno son relativamente favorables, pero no se ha localizado una autorización expresa para archivo raw indefinido ni para retener indefinidamente OHLCV/indicadores derivados.
2. **Cboe Europe Delayed Transparency — NO APROBADO; descartar como fuente de señales mientras siga vigente el disclaimer.** Su política de datos 2026 confirma que el uso interno de delayed/historical data para análisis e investigación no está sujeto a fees ni requiere Data Agreement. Sin embargo, la página pública de descarga impone un disclaimer que dice que los datos son sólo informativos y no deben utilizarse para decisiones de inversión. Tampoco se ha acreditado retención indefinida ni se ha verificado el esquema específico del CSV público.

SIX no resuelve el requisito de acciones: su página pública ofrece principalmente cierres diarios/turnover y documenta tablas de trades individuales retrasados para bonos CHF. Deutsche Börse/Xetra ya estaba investigada y no aparece evidencia nueva que cambie su dictamen.

**Recomendación:** cerrar la búsqueda de tapes europeos gratuitos como vía de aprobación inmediata. Si se desea una última comprobación documental focalizada, que sea exclusivamente LSEG: cláusulas completas de uso, retención, correcciones y formato de TRADEcho EU. No ampliar la búsqueda a más bolsas genéricas sin un indicio concreto de derechos de archivo.

## 1. Criterios

Se ha evaluado si la fuente proporciona, o documenta con claridad:

- Post-trade individual, no sólo precio neteado o agregados.
- Fichero/API automatizable y esquema correspondiente al producto público exacto.
- Identificador de instrumento/ISIN, MIC, timestamp, precio, cantidad y divisa.
- Identificador de operación, flags, cancelaciones y correcciones.
- Uso cuantitativo privado interno.
- Automatización recurrente.
- Retención indefinida de raw o de derivados OHLCV.
- Coste cero, preferiblemente.

Se distingue la página pública de descarga del feed técnico y de los productos históricos/comerciales. La presencia de campos regulatorios no demuestra por sí sola que el fichero contenga el tape completo, ni concede derechos de archivo.

## 2. LSEG Delayed Market Data — TRADEcho EU

### 2.1 Producto y entrega

La página oficial DMD confirma:
- Datos pre-trade y post-trade con retraso de 15 minutos.
- Ficheros generados cada minuto.
- Formato delimitado por punto y coma.
- Timestamps y nombres de fichero en UTC.
- Ficheros post-trade para London Stock Exchange (XLON), Turquoise (TGHL), Turquoise Europe (TGHE), TRADEcho UK (ECHO) y TRADEcho EU (ECEU).
- Fichero consolidado de cierre para TGHE y ECEU; la página no promete un consolidado equivalente para todos los demás MIC.

La publicación se puede consultar sin registro en el servicio DMD. La retirada del registro obligatorio fue anunciada en el cambio de servicio de diciembre de 2025.

### 2.2 Esquema documentado — TRADEcho EU

Los avisos oficiales de LSEG de 2025/2026 describen el formato de los post-trade files TRADEcho EU. Los campos documentados incluyen:

- Trading date and time.
- Instrument identification code.
- Price, Missing Price, Price currency y Price notation.
- Quantity, Quantity in measurement unit y Notation of the quantity in measurement unit.
- Notional amount y Notional currency.
- Venue of execution y Third-country trading venue of execution.
- Publication Date and Time y Venue of publication.
- Transaction Identification Code.
- Transaction to be cleared.
- Flags.
- Number of transactions.

El aviso de 30-01-2026 confirma que el formato no cambia y documenta nuevos valores de flags efectivos el 02-03-2026: MTCH, MLF1, MIF2, LLF3, LIF4, VLF5, VIF5, DEFF, NEGO, OMIS, FULO, AGFW y FULG.

Esto aporta una base técnica fuerte para distinguir ejecución y publicación y para agrupar por instrumento/venue. Sin embargo:
- La documentación citada describe el esquema de TRADEcho EU; no debe trasladarse automáticamente a XLON, TGHL, ECHO o TGHE.
- Instrument identification code no equivale necesariamente a ISIN en todos los registros: hay que confirmar el tipo de identificador y el mapping de referencia.
- No se ha verificado si el fichero público serializa las cancelaciones/correcciones como eventos enlazables, qué flags las identifican ni si un transaction ID se conserva al corregir una operación.
- Number of transactions indica que puede haber mensajes agregados; no se puede asumir que cada fila represente una ejecución individual.
- No se ha descargado ni inspeccionado ningún fichero.

### 2.3 Automatización

El servicio publica ficheros de manera recurrente y sin registro. El Reglamento Delegado (UE) 2025/1156, artículo 25(b), exige que los datos post-trade delayed estén disponibles en formato machine-readable y en programas comunes que permitan automatizar su extracción; además, cada día de negociación debe estar disponible en el mismo fichero para todos los instrumentos o una categoría de instrumentos.

Esta obligación regulatoria respalda la extracción automatizada de delayed post-trade para los venues dentro del ámbito UE. No equivale a una autorización contractual para scraping arbitrario, ni concede por sí misma retención histórica perpetua. La parte UK debe analizarse bajo su marco regulatorio propio.

### 2.4 Derechos y retención

Los términos publicados por LSEG permiten a personas físicas o jurídicas utilizar los Delayed Data tal como LSEG los publica en el sitio web. La licencia se exige cuando se redistribuyen datos cobrando una tarifa, se cobra por acceder al servicio o se ofrecen servicios de valor añadido de pago.

Lectura para Market Radar:
- **Uso privado interno:** la redacción es favorable; no se ha encontrado una tarifa explícita para análisis privado no distribuido.
- **Non-Display automatizado:** no aparece una prohibición expresa en los términos públicos consultados, pero tampoco una concesión específica que detalle el caso de uso cuantitativo automatizado. La obligación regulatoria de extracción machine-readable no sustituye esa aclaración contractual.
- **Raw retention indefinida:** no se ha localizado una concesión expresa.
- **OHLCV/indicadores derivados retenidos indefinidamente:** no se ha localizado una concesión expresa ni una definición de derivados que permita asumir perpetuidad.
- **Uso de los datos en servicios de IA externos:** no se ha encontrado una autorización específica; no enviar datos a un LLM externo.

La disponibilidad de ficheros minuto a minuto o de un consolidado diario no es una licencia de archivo local indefinido.

### 2.5 Dictamen

**CANDIDATO TÉCNICO PRIORITARIO — NO APROBADO.**

Es el candidato más prometedor de esta investigación por su formato público, frecuencia y riqueza de campos. No cumple todavía el criterio de derechos de retención y uso automatizado inequívoco. Tampoco se han validado correcciones, completitud o si cada registro es una ejecución individual.

Condiciones documentales para reconsiderarlo:
1. Aclarar si el usuario puede automatizar la descarga recurrente para análisis privado.
2. Aclarar si puede conservar indefinidamente los ficheros raw y/o las barras OHLCV y señales derivadas.
3. Obtener una especificación completa del formato público TRADEcho EU y semántica de cada flag.
4. Confirmar cancelaciones/correcciones, identificadores, agregaciones, cobertura y mapping de ISIN/MIC.
5. Separar explícitamente TRADEcho EU (ECEU) de TRADEcho UK (ECHO), LSE (XLON) y Turquoise.

No contactar a LSEG, descargar ficheros, crear cuentas ni probar endpoints en esta tarea.

## 3. Cboe Europe Delayed Transparency

### 3.1 Producto y formato público

La página oficial publica CSV de transparencia delayed a 15 minutos:
- Ficheros minuto a minuto.
- Un fichero diario agregado de post-trade EU disponible al cierre.
- Acceso a través de la página pública con selección de categoría, venue, trade type y fecha.

El disclaimer indica que la fuente no garantiza exactitud, completitud, secuencia ni continuidad y que el dato se entrega “as is”. No se ha confirmado un esquema versionado que corresponda inequívocamente a los CSV públicos actuales. La especificación del feed técnico Cboe no debe usarse como sustituto del esquema de estos CSV.

### 3.2 Política de uso 2026

La Cboe Europe Market Data Policy efectiva el 01-08-2026:
- Define Delayed Market Data como datos publicados con 15 minutos de retraso.
- En la sección 6 indica que el uso interno de Delayed y Historical Data, incluyendo análisis pre/post-trade, risk management y research, no está sujeto a fees y no requiere Data Agreement.
- El uso Non-Display descrito en la política para aplicaciones automatizadas y otros fines se refiere a Real-time Data.
- El EOD Data distribuido no está sujeto a fees ni Data Agreement según la sección 6.
- Exige conservar libros y registros de cumplimiento al menos tres años (sección 3).

La cláusula sobre almacenamiento de datos por Market Data Clients permite conservarlos para fines de registro exigidos por ley/regulación; no concede archivo raw perpetuo para construir un dataset histórico de análisis. El requisito de tres años afecta a los registros de cumplimiento del cliente, no a una licencia de retención indefinida de todo el tape.

### 3.3 Conflicto con el uso de Market Radar

El disclaimer específico de la página pública de Delayed Transparency dice que los datos se ofrecen sólo para fines informativos y que no deben utilizarse como base para decisiones de trading, inversión, valoración u otras decisiones. Market Radar pretende generar señales cuantitativas de inversión.

Esta condición hace que Cboe no sea una fuente adecuada para el objetivo actual mientras el disclaimer siga vigente, aunque la política general de datos sea favorable al análisis interno delayed.

### 3.4 Dictamen

**NO APROBADO; DESCARTAR COMO INPUT DE SEÑALES DE INVERSIÓN.**

Razones:
- Disclaimer incompatible con el uso previsto en Market Radar.
- No hay autorización inequívoca de retención raw ni derivados indefinidos.
- No se ha validado el esquema del CSV público actual.
- No se ha confirmado que el fichero diario conserve un registro individual por operación ni la semántica de cancelaciones/correcciones.

No descargar ficheros ni intentar automatizar el servicio.

## 4. SIX Swiss Exchange — comprobación de alcance

La página oficial Historical Prices confirma:
- Ficheros diarios de cierre y turnover de acciones de Swiss Stock Exchange.
- Primera publicación diaria a las 17:45 CET y actualizaciones horarias hasta las 23:45 CET por cambios de off-order-book data.
- Publicación retrasada de ciertas operaciones ilíquidas y de gran volumen.
- Tablas de operaciones individuales con publicación retrasada para bonos CHF.
- Referencias a ficheros de correcciones, atributos y Trade Type and Flags.

La evidencia pública localizada no acredita un tape gratuito de operaciones individuales de acciones con cobertura completa. Los trades individuales mencionados expresamente corresponden a bonos CHF. La página remite además a datos de referencia en un entorno cerrado de Data Services.

**Dictamen: DESCARTADO para el requisito de tape gratuito de acciones.** No es necesario continuar investigando SIX salvo que aparezca una oferta pública distinta para equities.

## 5. Deutsche Börse / Xetra

La página oficial vigente confirma acceso gratuito a ficheros delayed de pre-trade y post-trade:
- 15 minutos de retraso.
- Publicación una vez por minuto.
- Disponibilidad hasta medianoche del siguiente día hábil.
- UTC.
- Ficheros gzip con contenido JSON.

No se ha encontrado evidencia nueva que cambie el dictamen previo sobre uso cuantitativo Non-Display y retención indefinida. Se mantiene la decisión anterior: **NO APROBADO**. No reabrir el análisis salvo documentación contractual nueva y específica.

## 6. Comparación

| Candidato | Individualidad / esquema | Automatización | Uso cuantitativo privado | Retención indefinida | Dictamen |
|---|---|---|---|---|---|
| LSEG TRADEcho EU | Campos transaccionales detallados; agregaciones/correcciones no resueltas | Ficheros cada minuto; base regulatoria UE para extracción | Favorable, pero sin concesión específica detallada | No acreditada | **Prioritario, no aprobado** |
| Cboe Europe | CSV público; esquema actual no validado | Minutero + diario | Política favorable, pero disclaimer incompatible con decisiones de inversión | No acreditada | **Descartar para señales** |
| SIX | Cierres/turnover equities; trades individuales documentados para bonos CHF | Descargas web | No es el tape de acciones requerido | No acreditada | **Descartado** |
| Deutsche Börse | JSON delayed | Minutero, automatizable técnicamente | Derechos no resueltos | No acreditada | **No aprobado** |
| Euronext Trades Files | CSV sin esquema público confirmado | Automatización no documentada | Términos favorables en general, pero ambiguos para copia/archivo | No acreditada | **Prioritario previo, no aprobado** |
| Aquis | Ficheros públicos Current/Previous; esquema del feed técnico no transferible | Mecanismo recurrente no autorizado claramente | Non-Display no resuelto | Raw limitado; derivados no perpetuos confirmados | **No aprobado** |
| Spotlight | CSV delayed; esquema versionado no localizado | Cada minuto | Ambigüedad Non-Display/uso interno | No acreditada | **No aprobado** |
| NGM | Esquema CSV no localizado | No documentada claramente | Derived Information/notificación ambiguos | No acreditada | **No aprobado** |
| Wiener Börse | MiFID delayed neteado; tick-by-tick de pago | Según producto | Contrato directo para Non-Display | MDA favorable sólo para datos recibidos bajo contrato | **No gratuito-first** |

## 7. Decisión global y recomendación

**No existe evidencia suficiente para aprobar una fuente europea gratuita de tapes de acciones con automatización privada y retención indefinida.**

La búsqueda gratuita-first debe cerrarse como bloqueada para la ingesta europea de operaciones individuales. No tiene sentido seguir añadiendo candidatos sólo porque tengan una página de transparencia MiFID o un CSV descargable.

Si el proyecto decide mantener abierta una única línea documental, debe limitarse a LSEG TRADEcho EU, por su mejor esquema y por la regulación sobre extracción machine-readable. La condición de salida es binaria: autorización suficientemente clara para automatización privada y retención indefinida de raw o derivados. Si no se acredita, cerrar también esa línea.

Alternativas de producto si se cierra:
- Replantear Europa con OHLCV EOD de un proveedor comercial que permita expresamente uso privado, almacenamiento y análisis automatizado, sólo después de comparar costes y licencias.
- Mantener la búsqueda de tape individual sólo para EE. UU. u otras jurisdicciones con términos adecuados.
- No simular OHLCV de operaciones individuales a partir de precios neteados, snapshots o agregados regulatorios.

## 8. Fuentes oficiales

### LSEG
- Delayed Market Data: https://dmd.lseg.com/
- Aviso TRADEcho EU post-trade changes Q1 2026: https://docs.londonstockexchange.com/sites/default/files/documents/live_cds_-_001_-30012026_-_london_stock_exchange_delayed_market_data_-_tradecho_eu_post-trade_file_changes_q1_2026.pdf
- Aviso de cambios de formato TRADEcho EU: https://docs.londonstockexchange.com/sites/default/files/documents/live_-_001_-_22082025_-_london_stock_exchange_-_delayed_market_data_service_changes_q4_2025.pdf
- Aviso Turquoise/Turquoise Europe: https://docs.londonstockexchange.com/sites/default/files/documents/turquoise_%28tghl%29_and_turquoise_europe_%28tghe%29_delayed_market_data_post_trade_file_changes_Q1_2026.pdf
- Aviso de nuevo servicio DMD y fin del registro obligatorio: https://docs.londonstockexchange.com/sites/default/files/documents/002_-_09102025_-_london_stock_exchange_-_delayed_market_data_service_changes_q4_2025_-_update.pdf

### Cboe Europe
- Descarga pública delayed: https://www.cboe.com/markets/eu/equities/transparency-data/
- Cboe Europe Market Data Policy, efectiva 01-08-2026: https://cdn.cboe.com/resources/participant_resources/Cboe_Europe_Data_Policy_August_2026.pdf

### SIX
- Historical Prices: https://www.six-group.com/en/market-data/statistics/historical-prices.html

### Deutsche Börse
- Delayed Data: https://www.mds.deutsche-boerse.com/mds-en/real-time-data/Delayed-data
- Agreements & Guidelines: https://mds.deutsche-boerse.com/mds-en/real-time-data/agreements

### Marco regulatorio UE
- Reglamento Delegado (UE) 2025/1156, artículos 24–25: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=oj%3AL_202501156

## 9. Limitaciones y acciones no realizadas

Investigación documental exclusivamente. No se ha:
- Contactado con proveedores.
- Creado cuentas ni solicitado licencias.
- Descargado ningún fichero de mercado ni histórico.
- Ejecutado API, scraper, wget ni automatización.
- Consumido cuotas.
- Desarrollado adaptador.
- Contratado servicios ni asumido costes.
- Emitido dictamen jurídico.

Las páginas públicas y avisos técnicos no sustituyen un acuerdo contractual. Las conclusiones son una evaluación conservadora de documentación pública, no asesoramiento legal.
