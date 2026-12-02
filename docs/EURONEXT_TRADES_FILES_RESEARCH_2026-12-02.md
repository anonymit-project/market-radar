# Euronext Trades Files — revisión documental (02-12-2026)

## Dictamen ejecutivo

**Estado: NO APROBADO para ingesta automatizada persistente de Market Radar.** Euronext sigue siendo el candidato técnicamente más interesante entre las fuentes europeas examinadas, pero no cumple todavía el criterio de aprobación: la documentación pública no resuelve de forma inequívoca la copia/retención histórica de los CSV ni define el esquema real del fichero. Tampoco documenta un mecanismo de descarga automatizada recurrente.

Hay una mejora relevante frente a la lectura anterior: los términos específicos de *Delayed Trade Data* dicen que el derecho de uso es gratuito y no impone restricciones salvo en caso de distribución. Esto respalda un uso privado interno más amplio que una licencia comercial estándar. Sin embargo, la misma página incorpora un aviso de copyright que dice que los datos no pueden copiarse ni redistribuirse sin autorización. Descargar y archivar sistemáticamente implica copias. No se puede resolver esa tensión interpretativa a favor de una retención indefinida sin confirmación específica.

La página general de licencias y el EMDA no deben confundirse con los términos específicos de los CSV retrasados. El EMDA vigente desde 01-10-2026 regula información licenciada bajo ese acuerdo; no demuestra por sí solo que el uso gratuito de Trades Files esté sujeto a las mismas tarifas de non-display. A la inversa, tampoco debe usarse el EMDA para afirmar que OHLCV derivados de Trades Files tienen derechos perpetuos.

## 1. Producto, acceso y cobertura documentada

La página oficial **Trades Files** declara:
- datos post-trade retrasados un máximo de 15 minutos respecto a la publicación inicial;
- ficheros CSV generados por el servicio de descarga bajo petición;
- timestamps expresados en UTC;
- disponibilidad del dato retrasado durante al menos 24 horas;
- opciones de periodo: últimos 15 minutos, última hora, sesión actual, desde la sesión anterior y sesión anterior;
- tipos de fichero seleccionables: Equities, ETFs & Funds, Warrants & Certificates, Fixed Income, Equity & Index Derivatives y Commodity Derivatives;
- ubicaciones seleccionables: Amsterdam, Brussels, Dublin, Lisbon, Milan, Oslo y Paris.

Para Market Radar interesa seleccionar exclusivamente **Equities** y tratar cada ubicación como un universo venue-specific. La página no publica un inventario exhaustivo de instrumentos/ISIN cubiertos por cada ubicación ni acredita que el conjunto de CSV incluya toda la actividad negociada en otros venues/MTF/APA. Tampoco debe confundirse la lista de ubicaciones del servicio con cobertura paneuropea consolidada.

**Acceso:** el servicio crea CSV al solicitar la descarga. La documentación pública examinada no identifica API, endpoint soportado, SFTP, feed continuo, calendario de publicación por fichero ni autorización explícita para automatizar peticiones periódicas. Que la página sea accesible y produzca CSV no demuestra que scraping, automatización de navegador o llamadas a endpoints internos estén autorizados.

## 2. Esquema y semántica

La página Trades Files no ofrece un diccionario de campos, esquema CSV versionado, ejemplo de fichero ni especificación de cabeceras. Por tanto, a fecha de esta revisión no están documentalmente confirmados para el CSV:
- ISIN u otro identificador de instrumento;
- MIC de ejecución y MIC de publicación;
- timestamp de ejecución frente a timestamp de publicación;
- precio, moneda, price notation, cantidad y unidad;
- transaction ID estable;
- flags de operaciones especiales, cancelaciones y enmiendas;
- representación de valores ausentes, precisión, separadores y reglas de serialización.

El Reglamento Delegado (UE) 2017/587 (RTS 1), en su versión consolidada vigente consultada, define los campos que deben publicarse para transparencia post-trade de acciones: fecha/hora de negociación, ISIN, precio, moneda y notación del precio, cantidad, venue de ejecución, venue de publicación, código de identificación de transacción y flags aplicables. Define además la publicación de un nuevo reporte con flag CANC al cancelar y de un reporte CANC más uno AMND corregido al enmendar.

**Límite esencial:** la obligación regulatoria no demuestra que el CSV descargable incluya todos esos campos, que los exponga con los mismos nombres ni que el fichero conserve eventos anteriores de cancelación/enmienda. RTS 1 es una referencia de requisitos, no el esquema del producto.

## 3. Operaciones, flags y reconstrucción OHLCV

RTS 1 incluye flags como BENC, NPFT, PORT, CONT, PRIC, ALGO, CANC y AMND, con aplicabilidad según venue/tipo de publicación. Para construir OHLCV hay que conocer y aplicar al menos los flags que distinguen operaciones canceladas/enmendadas, operaciones no formadoras de precio, portfolio/contingent, benchmark/VWAP y operaciones negociadas bajo condiciones especiales.

La documentación pública de Trades Files no explica:
- si el CSV incorpora los flags RTS 1;
- si publica los reportes CANC/AMND y cómo enlazarlos al trade original;
- si entrega sólo el estado final o también mensajes de corrección;
- cómo clasifica subastas, operaciones especiales, non-price-forming, portfolio, contingent o deferred;
- si quantity es número de acciones, nominal u otra unidad para cada segmento.

Por tanto, **no puede certificarse la reconstrucción OHLCV fiable sólo con documentación pública**. En teoría, si el CSV contiene un registro por operación con ISIN, execution timestamp, precio, moneda, cantidad, MIC, transaction ID y flags completos, se podrían construir barras diarias por venue después de aplicar correcciones y filtros. Pero esa condición no está probada.

Cualquier futura barra debe denominarse, por ejemplo, `Euronext Amsterdam venue-only`, no volumen consolidado de ASML/acción. No sumar automáticamente operaciones publicadas por APA ni mezclar venues sin resolver duplicados y MIC de ejecución/publicación.

## 4. Derechos: uso privado, non-display, análisis y derivados

### 4.1 Términos específicos de Delayed Trade Data

La página del producto incorpora los **Terms and Conditions for Delayed Trade Data**:
- el derecho de uso es gratuito;
- el texto dice que los términos no imponen restricciones al uso, salvo en caso de distribución;
- se prohíbe poner los datos a disposición de terceros sin autorización en los supuestos descritos;
- Euronext mantiene la propiedad intelectual sobre los datos y los términos no transfieren esos derechos;
- Euronext no garantiza que los datos sean completos, exactos, puntuales o entregados sin interrupción.

Esto es evidencia favorable para uso individual interno y análisis privado no distribuido. La redacción específica no establece expresamente una tarifa de non-display ni exige firmar EMDA para el uso interno gratuito de esos CSV.

### 4.2 Ambigüedad sobre copia y retención raw

La misma página muestra un aviso de copyright que indica que los datos no pueden copiarse ni redistribuirse por ningún medio salvo autorización específica. Ese aviso aparece en la página del producto y se reproduce en el disclaimer de distribución de los términos.

No hay una cláusula específica que diga que el usuario puede mantener copias locales indefinidas, crear un archivo histórico propio o conservar todos los CSV descargados después de que dejen de estar disponibles en la web. El servicio garantiza disponibilidad de al menos 24 horas, no una licencia de archivo perpetuo.

La lectura de que la cláusula «uso sin restricciones salvo distribución» permite cualquier copia técnica necesaria para el uso privado es plausible, pero no es inequívoca frente al aviso de no copiar. **Raw histórico indefinido: NO RESUELTO.**

### 4.3 OHLCV derivados y análisis cuantitativo

Los términos específicos de Delayed Trade Data no definen *Derived Data*, *Original Created Works* ni derechos de retención de OHLCV. No prohíben expresamente calcular indicadores o señales privadas, siempre que no exista distribución; pero tampoco conceden de forma expresa un derecho perpetuo sobre barras calculadas a partir de los datos.

El EMDA general vigente desde 01-10-2026 define *Original Created Work* como datos derivados que no permitan reconstruir fácilmente la información fuente ni puedan utilizarse como sustituto de ésta. Incluye como ejemplos VWAP, índices y cifras analíticas/quantitative. Sin embargo, esta definición forma parte del EMDA y no se puede trasladar automáticamente al uso gratuito de Trades Files. Un OHLCV diario por instrumento puede conservar información suficiente para aproximar o sustituir partes relevantes del tape; su clasificación como obra derivada protegida no puede presumirse.

La declaración Euronext sobre IA de 13-07-2026 indica que, bajo EMDA/EDSA, introducir Information en una aplicación de IA cuenta como Non-Display Use, y que revelar información a terceros es Redistribution. El documento se refiere expresamente a EMDA/EDSA; no aclara el régimen de los Trades Files gratuitos. Market Radar no debe enviar CSV ni datos derivados a un LLM externo hasta resolver qué régimen contractual aplica.

**OHLCV derivado retenido indefinidamente: NO RESUELTO.** El análisis técnico y las señales privadas parecen compatibles con la libertad general de uso del producto retrasado, pero no se puede elevar esa interpretación a aprobación contractual mientras siga sin aclararse la copia/archivo y el estatus de las barras.

## 5. Matriz de requisitos

| Requisito | Estado | Evidencia / limitación |
|---|---|---|
| Precio de acceso | **Confirmado** | Trades Files gratuito; retraso máximo 15 min |
| CSV descargable | **Confirmado** | Servicio genera CSV bajo petición |
| Timestamp UTC | **Confirmado** | Declarado expresamente en página |
| Disponibilidad mínima | **Confirmado** | Al menos 24 h; no es retención del usuario |
| Mercados/ubicaciones | **Confirmado parcialmente** | Amsterdam, Brussels, Dublin, Lisbon, Milan, Oslo, Paris |
| Clase Equities | **Confirmado** | Selector específico; cobertura completa de acciones ordinarias no cuantificada |
| ISIN, MIC, execution timestamp | **No resuelto** | RTS 1 exige semántica, pero CSV no tiene esquema publicado |
| Precio, cantidad, divisa | **No resuelto** | Sin diccionario de columnas para el fichero |
| Transaction ID y flags | **No resuelto** | Sin especificación CSV ni reglas de correcciones |
| Subastas/operaciones especiales | **No resuelto** | No hay guía del tratamiento en Trades Files |
| OHLCV fiable por venue | **Condicionado** | Posible sólo si el CSV expone campos y flags suficientes y completos |
| Completitud/garantía de entrega | **No confirmado** | Euronext excluye garantía de integridad, exactitud y puntualidad |
| Automatización recurrente | **No resuelto** | Descarga bajo petición; no se documenta API ni permiso para automatización |
| Uso privado interno gratuito | **Confirmado en términos generales** | Cláusula específica de uso gratuito sin restricciones salvo distribución |
| Non-display para análisis privado | **Condicionado** | Términos específicos favorables, pero no tratan expresamente automatización/cálculo; EMDA no debe aplicarse sin más |
| Copia sistemática y retención raw indefinida | **No resuelto** | Aviso de copyright prohíbe copiar; no hay cláusula de archivo perpetuo |
| Retención indefinida de OHLCV derivado | **No resuelto** | Sin régimen expreso en los términos específicos |
| Indicadores/señales privadas | **Condicionado** | No hay prohibición explícita de uso interno, pero la persistencia/derivación queda sin cerrar |
| Coste recurrente | **Confirmado: 0 € publicado** | El acceso al servicio retrasado es gratuito; no equivale a aprobación de uso automatizado |

## 6. Comparación con la conclusión anterior

La revisión del 24-11-2026 ya había detectado la contradicción entre uso gratuito sin restricciones salvo distribución y el aviso de copyright que prohíbe copiar. Esa conclusión se mantiene.

La revisión actual añade:
1. La página actual detalla selector de seis clases de producto y siete ubicaciones, cinco ventanas temporales y generación de CSV bajo petición.
2. La documentación de Euronext y el marco regulatorio vigente se han revisado de nuevo; no se ha encontrado especificación del CSV de Trades Files.
3. Los términos específicos siguen siendo más favorables que el EMDA comercial para uso interno gratuito. No debe inferirse una tarifa EMDA de non-display para este producto sin demostrar que el EMDA aplica.
4. El EMDA efectivo desde octubre de 2026 contiene un marco explícito para Non-Display Data y Original Created Works, y una declaración separada para IA, pero sólo sirve como referencia de productos sujetos a EMDA/EDSA.
5. La automatización de descargas no está documentada como interfaz soportada.

No se ha contactado con Euronext, descargado ficheros, creado cuentas, llamado APIs ni consumido cuotas.

## 7. Dictamen y decisión para Market Radar

**Dictamen: candidato prioritario, pero NO APROBADO.** No descartarlo: los términos específicos proporcionan una base razonable para un futuro caso de uso privado sin redistribución y sin coste de acceso. Pero no cumple el criterio de éxito del proyecto, que exige autorización suficientemente clara para ingesta automatizada y almacenamiento histórico de derivados.

No iniciar piloto ni desarrollo del adaptador. Antes de aprobarlo deben resolverse documentalmente:
1. si los términos permiten copia técnica automatizada y archivo local indefinido de los CSV;
2. si las barras OHLCV/indicadores derivados pueden retenerse indefinidamente para uso privado;
3. si la descarga periódica automatizada está permitida y qué mecanismo soportado se debe usar;
4. el esquema real del CSV y el tratamiento de correcciones/flags, mediante documentación oficial o una muestra autorizada en una fase posterior.

Dado que el usuario ha prohibido contactar con proveedores, no se puede cerrar el punto jurídico por esa vía en esta tarea. No se recomienda sustituir la falta de autorización por una interpretación optimista.

## Fuentes oficiales

- Euronext Trades Files, términos específicos y opciones del servicio: https://marketdata.euronext.com/data-reporting-service/trades-file
- Euronext MiFID II compliant data / delayed data publication: https://www.euronext.com/en/data/pricing-specs-agreements/mifid-ii-compliant-data
- Euronext market data pricing & policies: https://www.euronext.com/en/data/real-time-data/pricing-specs-agreements/market-data-pricing-policies
- Euronext types of market data agreements: https://www.euronext.com/en/data/pricing-specs-agreements/data-agreements-types
- Euronext EMDA vigente desde 01-10-2026 (sólo referencia para productos bajo EMDA): https://connect2.euronext.com/sites/default/files/documentation/data/EMDA%20General%20Terms%20and%20Conditions%20and%20Policies%20(effective%201%20October%202026)_3.pdf
- Euronext statement on AI use under EMDA or EDSA (13-07-2026): https://connect.euronext.com/sites/default/files/documentation/data/Euronext%20statement%20on%20AI%20use%20under%20EMDA%20or%20EDSA_0.pdf
- Commission Delegated Regulation (EU) 2017/587, consolidated version 23-11-2025 (RTS 1): https://eur-lex.europa.eu/eli/reg/2017/587

## Limitaciones

Investigación documental exclusivamente. No se han descargado ni inspeccionado CSV, no se ha ejecutado automatización, no se han usado APIs, no se ha comprobado el contenido real de los ficheros ni se ha emitido dictamen jurídico. Los campos RTS 1 no se deben presentar como campos verificados del CSV de Euronext.
