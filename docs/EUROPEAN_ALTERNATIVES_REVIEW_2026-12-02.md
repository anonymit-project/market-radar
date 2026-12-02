# Alternativas europeas post-trade — revisión documental (02-12-2026)

## Dictamen ejecutivo

**Ninguna alternativa nueva queda aprobada para Market Radar.** Se han examinado Spotlight, Aquis, Wiener Börse y sus mercados asociados, Cboe Europe, GPW, Deutsche Börse/Xetra y Borsa İstanbul. Las barreras principales siguen siendo el derecho a procesar datos delayed de forma automatizada/non-display, el esquema de los ficheros públicos y la retención histórica de datos raw o derivados.

| Candidato | Datos / formato | Automatización | Uso privado cuantitativo | Retención indefinida | Dictamen |
|---|---|---|---|---|---|
| Spotlight Stock Market | Post-trade delayed, ficheros públicos; campos regulatorios y flags declarados | Formato regulatorio preparado para extracción automatizada; mecanismo recurrente concreto no documentado | Uso delayed interno gratuito en términos generales, pero interacción con non-display automatizado no queda inequívoca | No acreditada para ficheros delayed gratuitos | **CONDICIONADO — NO APROBADO** |
| Aquis Exchange | Ficheros Current/Previous públicos, machine-readable, ≥15 min, grupos geográficos; trades de sus MTF | Descargables; feed spec con campos de trades, pero no validado para los ficheros públicos | Uso non-display previsto bajo licencia/Order Form; coste/exención para delayed no resuelto | Raw limitado a auditoría/registros internos/ley; derivados no confirmados indefinidamente | **CONDICIONADO — NO APROBADO** |
| Wiener Börse / partners | Productos delayed post-trade y ficheros tick-by-tick para Vienna, Prague, Ljubljana, Zagreb | SFTP y ficheros; esquema tick-by-tick no validado (enlace de descripción erróneo) | MDA permite non-display bajo acuerdo directo; sin fees non-display para delayed/EOD | Uso ilimitado tras terminar contrato para datos recibidos durante vigencia, en los fines pactados | **CONDICIONADO — opción de pago, no gratuita** |
| Cboe Europe | CSV delayed por minuto y fichero diario agregado | Página legacy con wget deprecated; método vigente no documentado | Disclaimer actual desaconseja usarlo para decisiones de inversión | No acreditada | **DESCARTADO como fuente primaria de señales** |
| Warsaw Stock Exchange (GPW) | Product B describe volumen por operación, pero no feed público abierto con esquema | Sin interfaz pública gratuita/automatizable identificada | Licencia/Subscriber Agreement para uso non-display | No acreditada | **DESCARTADO para fase gratuita-first** |
| Deutsche Börse / Xetra | JSON comprimido, retraso 15 min, actualización por minuto | Ficheros descargables y extracción automatizable | Bloqueo Non-Display/Other Application Usage no resuelto | Ventana pública hasta medianoche del siguiente día hábil; no licencia de archivo | **DESCARTADO** |
| Borsa İstanbul | CSV público diario/histórico de valor y volumen agregados; trades detallados sólo a distribuidores | Ficheros públicos agregados; no tape individual abierto | Distribución de trades mediante vendors licenciados | No acreditada | **DESCARTADO** |

## 1. Spotlight Stock Market

### 1.1 Política y datos

La política oficial vigente consultada es **version 2026.2**, adoptada y aplicable desde el 5 de noviembre de 2026. Sustituye la política anterior del 1 de octubre de 2026. Spotlight es el proveedor de los datos; Nasdaq los distribuye por cuenta de Spotlight.

La política distingue:
- Delayed Market Data: publicación con 15 minutos de retraso.
- Derived Data: información que no permite reconstruir el dato de mercado ni actuar como sustituto razonable.
- Non-Display: acceso o uso automatizado por una máquina sin acceso/uso de una pantalla por una persona.

Para Spotlight Equity Level 1, Level 2 y Last Sale, la tabla de productos permite retraso de 15 minutos. Describe datos post-trade, identificadores de instrumento y venue, flags MMT, timestamps de ejecución y publicación, tipos de operación y notaciones de precio. Level 1 incluye un nivel de profundidad y Level 2 cinco niveles; Last Sale contiene post-trade sin profundidad.

La sección 5.4 declara que Spotlight proporciona acceso gratuito y fácilmente accesible a datos delayed en su web para productos regulados y que los ficheros post-trade contienen todos los campos relevantes de transparencia, incluidos los flags. La regulación delegada (UE) 2025/1156, arts. 24–25, exige los campos relevantes de post-trade y un formato machine-readable/human-readable compatible con extracción automatizada; los datos de cada sesión deben estar en el mismo fichero, actualizado cada minuto.

**Límite del esquema:** no se ha localizado un diccionario CSV versionado específico del fichero público que permita verificar columna por columna ISIN, MIC, execution timestamp, precio, divisa, cantidad, transaction ID y flags CANC/AMND. La política describe el contenido regulatorio, pero no sustituye una especificación técnica del fichero. Tampoco se ha probado el archivo real ni su completitud.

### 1.2 Derechos y costes

La política dice que el uso interno de los productos delayed elegibles, sin distribución externa, no es fee-liable. También indica que el uso de delayed data es generalmente gratuito. Esto es favorable al uso individual privado.

Pero la misma política define Non-Display como uso automatizado de máquina e identifica análisis/cálculo como actividades Non-Display no comerciales. La sección 4.5 afirma que Non-Display está sujeto a tarifa independientemente de que el sistema esté en cloud, centro de datos o escritorio. La sección 5.3 declara que el uso interno de los productos retrasados elegibles sin distribución externa no está sujeto a tarifa. La interacción entre la exención delayed y el régimen general Non-Display para un pipeline personal automatizado de análisis no queda suficientemente inequívoca para aprobarlo sin interpretación contractual.

La política también enumera señales de compra/venta y alertas con precios como casos de Derived Data de un único valor que normalmente pueden estar sujetos a tarifas del producto subyacente en el régimen de datos real-time. No debe trasladarse automáticamente ese régimen al delayed, pero tampoco presumir que toda señal privada queda libre de obligaciones.

La política permite guardar y procesar **Spotlight Historical Data** en el ordenador para uso interno (sección 6.1). Sin embargo:
- Historical Data se define como datos de periodos anteriores al día hábil previo, archivados por el proveedor.
- Spotlight Historical View aparece como producto no elegible para retraso de 15 minutos.
- La autorización de guardar Historical Data no se extiende expresamente a los ficheros delayed gratuitos de la sección 5.4.
- No se ha encontrado un derecho expreso a retener indefinidamente los ficheros delayed gratuitos ni los OHLCV derivados de ellos.

La tarifa real-time dejó de ser gratuita el 1 de octubre de 2026. El fee schedule v2026.3 contempla categorías y tarifas por tipo de uso; no debe confundirse esa oferta comercial con el acceso gratuito delayed exigido por MiFIR.

### 1.3 Automatización y cobertura

La normativa europea exige que los ficheros delayed post-trade puedan extraerse automáticamente mediante programas de uso común. Es un fundamento técnico-regulatorio más sólido que una página que sólo muestra tablas HTML. Sin embargo, no se ha encontrado documentación que autorice expresamente un scraper o un endpoint concreto de descarga recurrente desde la web de Spotlight. La excepción de «Delayed Data Feed» de la política debe leerse en su contexto y no como permiso general para cualquier extracción automatizada o API.

Spotlight es un MTF centrado en empresas de crecimiento y valores admitidos a negociación en su plataforma; no ofrece cobertura paneuropea. Cualquier OHLCV reconstruido sería exclusivamente Spotlight/venue-specific.

### 1.4 Dictamen

**CONDICIONADO — NO APROBADO.** Es la mejor alternativa nueva encontrada porque la política actual describe campos post-trade y flags, y el uso interno de delayed data es gratuito en términos generales. No cumple todavía el criterio de aprobación por falta de permiso inequívoco para non-display automatizado y, sobre todo, retención indefinida de los ficheros delayed gratuitos o sus derivados.

Requisitos para reconsiderar:
1. Especificación CSV oficial/versionada que confirme campos, flags, identificadores y correcciones.
2. Aclaración documental de que el uso automatizado interno de delayed files para análisis cuantitativo/señales privadas está cubierto por la exención de uso interno gratuito.
3. Derecho expreso de archivo indefinido de los datos delayed o de OHLCV derivados.
4. Mecanismo soportado de extracción recurrente.

## 2. Cboe Europe

### 2.1 Acceso y formato

La página actual **Delayed Transparency Data Downloads** confirma:
- CSV con retraso de 15 minutos;
- ficheros por minuto;
- fichero diario agregado de post-trade UE disponible al cierre;
- selección por categoría, venue, tipo de operación y fecha.

La página antigua **MiFID Public Trade Data Downloads** está marcada como deprecated y remite a la página nueva. La antigua página documentaba comandos wget para automatizar las descargas, pero no debe tratarse como autorización o interfaz vigente después de su sustitución.

La especificación antigua MiFID Public Trade Data describía campos como ISIN, fecha/hora de ejecución, precio, moneda, notación, cantidad, venue de ejecución, timestamp de publicación, Trade ID y flags. No se debe trasladar automáticamente ese esquema al producto/página actual: la página nueva enlaza una especificación cuyo vínculo consultado no ha permitido confirmar que sea el diccionario del CSV delayed actual. La especificación del feed realtime Cboe contiene campos y flags CANC/AMND, pero es otro producto y no prueba el contenido de los ficheros delayed gratuitos.

### 2.2 Derechos, fiabilidad y retención

El disclaimer actual declara que los datos:
- se ofrecen «as is», sin garantías de exactitud, completitud, secuencia o puntualidad;
- no constituyen asesoramiento;
- son para información general y no para decisiones de trading o inversión; cualquier dependencia para decisiones de inversión se deja bajo riesgo del usuario;
- requieren atribución Cboe y aviso de retraso cuando se muestren.

No se ha encontrado una concesión clara de retención raw indefinida o de OHLCV derivado, ni una autorización vigente y específica para automatizar la página nueva. La regulación 2025/1156 obliga a ofrecer ficheros machine-readable y extracción automatizable, pero no otorga por sí sola derechos de archivo histórico indefinido.

Además, los ficheros de Cboe sólo representan los venues/servicios de publicación que se seleccionen; no deben tratarse como cinta consolidada de todas las bolsas europeas.

### 2.3 Dictamen

**CONDICIONADO técnicamente, DESCARTADO como fuente primaria de señales de inversión.** Es útil como referencia de transparencia post-trade y contraste de operaciones de venues/APA concretos. El disclaimer, la transición entre página legacy y actual, la falta de esquema confirmado para el producto nuevo y la ausencia de derechos de retención lo hacen inadecuado para ser la fuente primaria de Market Radar.

## 3. Warsaw Stock Exchange (GPW)

La documentación pública encontrada describe el **Product B (Shares — regulated market and NewConnect)** como información que incluye precio de referencia, apertura/cierre, máximo/mínimo, bid/ask, volumen de cada operación, volumen acumulado de sesión y variación de precio. Esto sugiere que GPW dispone de información transaccional, pero no acredita un feed público descargable de operaciones individuales ni un esquema con timestamps, ISIN, MIC, moneda, transaction ID y flags.

El Market Data License Agreement consultado contempla:
- uso de información dentro del grupo del licenciatario en aplicaciones Other Non-Display;
- posibilidad de licenciar a suscriptores el uso de información Delayed o End-of-Trading en aplicaciones Other Non-Display;
- definición de Private Use como acceso de una persona física para fines privados, no profesionales, siempre que el Subscriber Agreement incluya esa obligación;
- restricciones a la distribución de información delayed.

El PDF accesible tiene en su nombre de fichero la referencia 1.01.2027, mientras que su Appendix 1 declara efectividad desde 1 de octubre de 2026. No se ha resuelto si el documento completo es la versión aplicable a 2 de diciembre de 2026. Por prudencia no se extrapola como licencia vigente definitiva.

No se ha localizado una descarga pública gratuita, una API pública de trades ni un permiso de automatización/archivo para un usuario individual sin Subscriber Agreement. El acuerdo y sus fee schedules son un marco contractual de distribución/uso, no evidencia de un dataset abierto gratuito.

**Dictamen: DESCARTADO para la fase gratuita-first.** Sólo reconsiderar si aparece una ruta oficial de acceso individual, gratuita, automatizable y con derechos de almacenamiento claros, junto con esquema de operaciones.

## 4. Deutsche Börse / Xetra — reexamen

La página oficial actual confirma ficheros JSON comprimidos, 15 minutos de retraso, actualizaciones cada minuto, timestamps UTC y disponibilidad hasta medianoche del siguiente día hábil para los mercados regulados del grupo. La regulación 2025/1156 refuerza el formato automatizable.

Esto no cambia la decisión anterior: el uso de Market Radar incluye análisis cuantitativo y señales, no sólo visualización. La política y documentación de uso de Deutsche Börse distinguen el acceso gratuito delayed del uso Non-Display/Other Application Usage, y no se ha identificado una autorización gratuita clara para este caso. La ventana de disponibilidad del portal no equivale a derecho de retención histórica indefinida.

**Dictamen: DESCARTADO para Market Radar en la fase actual**, salvo que cambien las condiciones o se encuentre una licencia gratuita aplicable al uso privado concreto. No volver a abrirlo sólo por el hecho de que el fichero sea descargable.

## 5. Efecto de la regulación europea 2025/1156

El Reglamento Delegado (UE) 2025/1156, en particular los artículos 24 y 25, establece contenido post-trade conforme a RTS 1/RTS 2 y un formato machine-readable/human-readable compatible con extracción automatizada. También exige que los datos de cada sesión estén en el mismo fichero y que el fichero se actualice cada minuto.

Esto mejora la posibilidad técnica de construir pipelines a partir de ficheros públicos, pero **no concede por sí solo**:
- licencia de uso non-display;
- autorización para scraping de cualquier endpoint o API privada;
- derecho de retención indefinida de datos raw;
- derecho de retención indefinida de OHLCV derivados;
- garantía de que un feed de un venue sea consolidado.

La transparencia gratuita de MiFIR y los derechos contractuales de almacenamiento/uso posterior son cuestiones distintas.

## 7. Aquis Exchange UK (AQXE) y Europe (AQEU)

### 7.1 Acceso público y cobertura

La página oficial Statistics publica datos de transparencia pre-trade y post-trade:
- fichero Current del último día de negociación, retrasado al menos 15 minutos;
- fichero Previous del día de negociación anterior, completo;
- formato descrito como machine-readable;
- AQXE: cuatro ficheros post-trade por grupos (UK/SWitzerland; Belgium/France/Netherlands/Portugal/Ireland; Germany/Austria/Czechia; Denmark/Finland/Italy/Norway/Spain/Sweden);
- AQEU: tres ficheros post-trade por grupos (Belgium/France/Netherlands/Portugal/Ireland; Germany/Austria; Denmark/Finland/Italy/Norway/Spain/Sweden).

Esto es una cobertura geográfica amplia de los instrumentos/mercados en los que Aquis publica transparencia, pero los datos son de las operaciones reportadas/ejecutadas en los MTF de Aquis, no de todas las operaciones del mercado de listing ni de un tape consolidado europeo. Cualquier OHLCV sería AQXE/AQEU venue-specific.

### 7.2 Campos y correcciones: límite entre feed y ficheros públicos

La especificación oficial Aquis Market Data Technical Specification v4.2 (agosto de 2026) describe el feed de market data:
- Trade Message: securityID, tradeType, quantity, price, orderRef, tradeRef, timestamp, MIC de segmento, flags regulatorios Binary MMT, mdFlags y pubTimestamp.
- Security reference data: securityID, UMTF code, ISIN, currency y MIC del mercado de listing.
- Trade Bust Message: permite identificar una operación anulada, con cantidad, precio, tradeRef, timestamp y MMT flags.
- Los tradeType distinguen operaciones continuas visibles/ocultas, Market at Close, LIS Cross, Benchmark Cross, Auction on Demand y VWAP Match.

No se ha demostrado que el formato de esa especificación multicast coincida exactamente con los ficheros públicos de transparencia de la página Statistics. Por tanto, los campos anteriores son evidencia del feed técnico Aquis, no un esquema ya validado del fichero downloadable. La especificación identifica Trade Bust, pero no se ha encontrado un mensaje de enmienda de trade equivalente a AMND. El tradeRef es un identificador de operación, pero su unicidad/alcance temporal debe comprobarse en el esquema aplicable.

### 7.3 Derechos, non-display y almacenamiento

Los Market Data Terms and Conditions vigentes desde 23-08-2026:
- conceden a Customers derechos de uso interno, Non-Display y creación/uso de Derived Works, pero sólo para los venues, productos, nivel y timing seleccionados en el Order Form;
- definen Non-Display como uso que no es Display; Non-Display Trading Activities incluye cálculos/algoritmos que producen decisiones de trading;
- indican que los derechos se conceden mediante una licencia limitada, revocable y no transferible;
- restringen backup/almacenamiento de los datos originales a lo necesario para Market Data Audit Policy, registros financieros internos y cumplimiento legal; aclaran que el almacenamiento no puede sustituir una licencia de Historical Data;
- establecen que los derechos de propiedad intelectual creados por el Customer sobre sus Derived Works pertenecen al Customer.

La Fee Schedule efectiva 23-08-2026 declara que los datos retrasados 15 minutos están disponibles gratuitamente bajo MiFIR. Sin embargo, también contiene categorías/licencias por tipo de uso y fees para productos de market data, incluido Non-Display. No se puede concluir que la obligación de acceso público gratuito exima automáticamente el uso automatizado privado/non-display de un contrato o fee. La tabla distingue categorías y usos; el coste aplicable a un usuario individual que ingiere los ficheros públicos delayed para análisis no queda determinado de forma inequívoca.

La Historical Data se define como datos de periodos anteriores al día hábil previo, archivados por Aquis. La tarifa publicada para AQXE/AQEU es £5.000 one-off o £560 rolling monthly. Esto refuerza que la ventana pública Current/Previous no debe convertirse en archivo histórico raw propio. Aunque la IP de Derived Works pertenece al Customer, no se ha encontrado una cláusula expresa que confirme retención perpetua de esos derivados tras terminar la licencia.

### 7.4 Dictamen

**CONDICIONADO — NO APROBADO.** Es un candidato técnicamente relevante: ficheros públicos machine-readable, Current/Previous, retraso de 15 minutos, cobertura de varios grupos europeos y una especificación de feed con ISIN, MIC, currency, timestamp, price, quantity, MMT y Trade Bust. Pero:
1. no se ha acreditado que el esquema del feed v4.2 sea el de los ficheros públicos;
2. las operaciones son sólo de AQXE/AQEU, no del mercado primario consolidado;
3. no está resuelto el derecho/coste de Non-Display automatizado para un particular que usa los ficheros gratuitos;
4. la retención raw para análisis histórico está limitada y no sustituye la licencia Historical Data;
5. la retención indefinida de OHLCV derivados no queda expresamente confirmada.

No descargar ficheros ni iniciar ingesta. No crear cuenta ni solicitar Order Form.

Fuentes oficiales:
- Statistics / Current & Previous trade transparency: https://www.aquis.eu/markets/statistics
- Market Data Terms and Conditions, effective 23-08-2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Terms_and_Conditions_a8be62f3e0.pdf
- Market Data Fee Schedule, effective 23-08-2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Fee_Schedule_Effective_23_August_2026_ad000c593a.pdf
- Market Data Technical Specification v4.2, August 2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Production_Aquis_Market_Data_Technical_Specification_v4_2_a83557a9c6.pdf
- Documents / legal agreements and technical specifications: https://www.aquis.eu/markets/documents


## 8. Wiener Börse / partner exchanges (Austria, Prague, Ljubljana, Zagreb, etc.)

### 8.1 Productos y formato

El portal oficial de contratos/documentos ofrece file descriptions y sample files para:
- Vienna Stock Exchange cash market tick-by-tick (sample .bz2);
- Prague Stock Exchange cash market tick-by-tick (sample .bz2);
- Ljubljana Stock Exchange cash market tick-by-tick (sample .bz2);
- Zagreb Stock Exchange cash market tick-by-tick (sample .bz2);
- además de ficheros EOD para otros mercados asociados (Belgrade, Banja Luka, Macedonia, etc.).

El Annex 1 del Market Data Agreement vigente desde 01-10-2026 lista productos de fichero tick-by-tick con precios mensuales: Vienna €1,445.89; Ljubljana €660; Prague €614.40; Zagreb €600. El acceso SFTP para productos de fichero tiene un coste adicional de €150/mes (incluye dos accesos). El producto MiFID II Disaggregated Post-Trade delayed tiene licencias de proveedor publicadas de Vienna €400.72/mes, Prague €143.52/mes, Ljubljana €123.41/mes y Zagreb €135/mes. Son importes de licencia de producto/proveedor; no deben confundirse con el coste final de un usuario particular.

El portal lista muestras y descripciones, pero el enlace de File description tick-by-tick consultado resuelve actualmente a un manual T7 EOBI de Deutsche Börse, no a una especificación de fichero WBAG. No se ha podido confirmar columna por columna el esquema del producto file. El producto Level 1 genérico se describe como último precio negociado con tamaño, mejor bid/ask y otros datos; no acredita por sí mismo un tape completo de operaciones individuales.

### 8.2 Derechos y retención

El Market Data Agreement v2.00, aplicable desde 01-10-2026, es especialmente relevante:
- concede derechos de Display y Non-Display bajo licencia y usos pactados;
- define Non-Display Data Use como software que procesa/consume datos fuera de display; el acuerdo requiere un contrato directo WBAG para Non-Display;
- el Annex 1 indica que no se cobran Non-Display Fees por Delayed y End-of-Day Market Data; sí hay Non-Display Fees para Real-Time;
- la cláusula 2.3 permite, incluso después de la disolución del acuerdo, utilizar por tiempo ilimitado los datos recibidos durante la vigencia del acuerdo, para los fines contractualmente acordados;
- la cláusula 4.9.4 establece que WBAG no reclama derechos de propiedad intelectual sobre datos derivados mediante Non-Display cuando los valores originales no pueden reconstruirse y el derivado no sustituye al Market Data, a un índice ni a una parte de ellos;
- el uso por un non-professional User se limita al uso personal relacionado con la gestión de sus activos personales, sin beneficio para terceros.

Esto es una base contractual de retención raw y derivados más clara que la encontrada en Spotlight o Aquis, pero sólo para datos efectivamente recibidos bajo un acuerdo y para el uso contratado. No convierte las muestras públicas en licencia general ni permite asumir que el uso sin contrato está autorizado.

### 8.3 Dictamen

**CONDICIONADO — NO APROBADO para el modelo gratuito-first.** Es la alternativa más clara en retención contractual: uso ilimitado tras terminar el acuerdo y ausencia de fees Non-Display para delayed/EOD. Pero la ruta de datos tick-by-tick es de pago (cientos o más de mil euros al mes, más SFTP), el esquema oficial del fichero no está correctamente documentado en el enlace consultado y no se ha demostrado que el producto MiFID delayed gratuito/low-cost sea un tape individual completo. Para avanzar haría falta un acuerdo directo y licencia de producto; no se ha contactado ni se ha solicitado.

## 9. Borsa İstanbul

La página oficial Market Data ofrece ficheros CSV diarios/históricos de valor negociado, volumen y número de contratos, ranking de miembros y estadísticas mensuales. Estos son agregados, no un registro público de cada ejecución con timestamp, precio y cantidad.

Borsa İstanbul declara que los datos de mercado real-time, delayed y EOD se distribuyen a través de vendors licenciados. Un documento oficial de 2019 para sharing de ficheros de broker ID describe un CSV EOD con segmento, código de instrumento, tipo de operación, precio, cantidad, identificador de miembro y fecha, pero el propio documento limita el sharing a Data Distributors contratados. No constituye una fuente pública gratuita para un usuario individual. El histórico se vende mediante DataStore.

**Dictamen: DESCARTADO para esta fase.** Hay datos CSV públicos agregados y ficheros transaccionales destinados a distribuidores licenciados, pero no se ha encontrado un tape de trades individual público y gratuito con derechos de automatización y archivo para uso personal. Además, Turquía no forma parte del marco MiFIR de la UE aplicable a las fuentes europeas reguladas.

Fuentes oficiales:
- Vienna Stock Exchange Contracts & Documents: https://www.wienerborse.at/en/market-data/market-data-sales/contracts-documents/
- Market Data Agreement valid from 01-10-2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/en-market-data-agreement-102026.pdf
- Annex 1 Product and Price List valid from 01-10-2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/en-annex1-market-data-agreement-102026.pdf
- VSE Market Data Policy October 2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/market-data-policy-vse-102026.pdf
- Borsa İstanbul Market Data: https://www.borsaistanbul.com/en/market-data
- Borsa İstanbul Data Dissemination: https://www.borsaistanbul.com/en/data/data-dissemination
- Borsa İstanbul Historical Data Sales: https://www.borsaistanbul.com/en/data/historical-data-sales
- Borsa İstanbul File Sharing Guidelines (2019): https://www.borsaistanbul.com/files/file-sharing-guidelines1AB68DFE8245.pdf

## 10. Conclusión global

La búsqueda no ha encontrado una fuente que cumpla simultáneamente todos los requisitos.

- **Spotlight** ofrece el acceso delayed gratuito más atractivo, pero no acredita retención histórica de los ficheros gratuitos y deja dudas sobre non-display automatizado.
- **Aquis** ofrece ficheros públicos machine-readable Current/Previous y un feed técnico rico, pero la especificación no se ha vinculado al fichero público y el uso non-display/archivo raw queda condicionado por licencia.
- **Wiener Börse** presenta el marco contractual más claro para retención: permite uso ilimitado tras finalizar el contrato de datos recibidos durante su vigencia y no cobra Non-Display Fees por delayed/EOD. Sin embargo, los ficheros tick-by-tick son productos de pago y su esquema no está validado; no es una solución gratuita-first.
- **Cboe** no es adecuada como fuente primaria de señales; **GPW** no ofrece una ruta gratuita abierta acreditada; **Xetra** sigue bloqueado por licencia; **Borsa İstanbul** sólo ofrece públicamente CSV agregados, no un tape individual abierto.

**Resultado: no hay nueva fuente aprobada.** No iniciar adaptadores ni ingesta. El proyecto debe reconocer que todavía no existe una fuente gratuita documentada que permita con suficiente certeza extracción recurrente, análisis privado automatizado y retención indefinida raw o derivada. Wiener Börse queda como alternativa contractual de pago si se autoriza presupuesto y se valida el esquema.

## 11. Fuentes oficiales

### Aquis
- Statistics / Current & Previous trade transparency: https://www.aquis.eu/markets/statistics
- Market Data Terms and Conditions, effective 23-08-2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Terms_and_Conditions_a8be62f3e0.pdf
- Market Data Fee Schedule, effective 23-08-2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Aquis_Exchange_Market_Data_Fee_Schedule_Effective_23_August_2026_ad000c593a.pdf
- Market Data Technical Specification v4.2, August 2026: https://aqx-web-prod-s3-public-read.s3.eu-west-2.amazonaws.com/Production_Aquis_Market_Data_Technical_Specification_v4_2_a83557a9c6.pdf

### Wiener Börse
- Contracts & Documents: https://www.wienerborse.at/en/market-data/market-data-sales/contracts-documents/
- Market Data Agreement valid from 01-10-2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/en-market-data-agreement-102026.pdf
- Annex 1 Product and Price List valid from 01-10-2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/en-annex1-market-data-agreement-102026.pdf
- VSE Market Data Policy October 2026: https://www.wienerborse.at/uploads/u/cms/files/market-data/market-data-policy-vse-102026.pdf

### Borsa İstanbul
- Market Data: https://www.borsaistanbul.com/en/market-data
- Data Dissemination: https://www.borsaistanbul.com/en/data/data-dissemination
- Historical Data Sales: https://www.borsaistanbul.com/en/data/historical-data-sales
- File Sharing Guidelines (2019): https://www.borsaistanbul.com/files/file-sharing-guidelines1AB68DFE8245.pdf

### Spotlight
- Política Market Data v2026.2, efectiva 05-11-2026: https://www.spotlightstockmarket.com/media/duljprpf/spotlights-market-data-policy-20262.pdf
- Fee Schedule v2026.3, efectiva 01-10-2026: https://www.spotlightstockmarket.com/media/2gcebjqk/261001-spotlights-market-data-fee-schedule-20263.pdf
- Aviso de nueva oferta y comercialización de real-time desde 01-10-2026: https://news.cision.com/spotlight-stock-market/r/technical-news---10-26-notification-to-spotlight-stock-market-s-market-data-customers--spotlight-wil%2Cc4369528
- Página oficial de Market Data: https://www.spotlightstockmarket.com/en/trading-members/market-data/

### Cboe
- Delayed Transparency Data Downloads: https://www.cboe.com/markets/eu/equities/transparency-data/
- MiFID Public Trade Data (legacy, página deprecated): https://www.cboe.com/markets/eu/equities/trade-data/
- MiFID Public Trade Data Specification (legacy): https://cdn.cboe.com/resources/participant_resources/Cboe_Europe_MiFID_Public_Trade_Data_Specification.pdf
- Cboe Europe RTS Realtime Feed Specification (producto distinto; no trasladar al delayed): https://cdn.cboe.com/resources/participant_resources/Cboe_Europe_RTS_Realtime_Feed_Specification.pdf

### Warsaw Stock Exchange
- WSE Market Data License Agreement Appendices: https://www.gpw.pl/pub/GPW/files/PDF/dane_rynkowe/WSE_Market_Data_License_Agreement_Appendices_1.01.2027.pdf

### Deutsche Börse
- Delayed Data: https://mds.deutsche-boerse.com/mds-en/real-time-data/Delayed-data
- Market Data Policy Guidelines and FAQ v2.8: https://www.mds.deutsche-boerse.com/resource/blob/4028410/8c40e8b49bbbae4adcf9aee2f8193ad6/data/Market%20Data%20Policy%20Guidelines%20and%20FAQ_V2_8.pdf

### Unión Europea
- Reglamento Delegado (UE) 2025/1156: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX%3A32025R1156
- Reglamento Delegado (UE) 2017/587 (RTS 1): https://eur-lex.europa.eu/eli/reg/2017/587

## 12. Limitaciones

Investigación documental pública exclusivamente. No se han descargado ficheros, inspeccionado CSV/JSON, creado cuentas, ejecutado APIs, automatizado accesos, consumido cuotas ni contactado proveedores. No se ha emitido dictamen jurídico. Los campos del marco regulatorio no deben presentarse como esquema de fichero validado hasta disponer de una especificación oficial concreta y, si procede, una muestra autorizada.
