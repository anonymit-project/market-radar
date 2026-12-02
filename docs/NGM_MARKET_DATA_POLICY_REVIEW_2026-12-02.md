# NGM — revisión de Market Data Policy v1.5 (02-12-2026)

## Dictamen ejecutivo

**Estado: NO APROBADO para ingesta automatizada persistente de Market Radar.** NGM sigue siendo un candidato técnicamente interesante para acciones nórdicas, pero la política v1.5, efectiva desde el 1 de octubre de 2026, introduce obligaciones que no estaban reflejadas en la investigación anterior (que citaba la v1.4). La nueva versión no resuelve el archivo indefinido de los ficheros gratuitos y deja una ambigüedad relevante sobre el uso de información derivada de datos delayed.

No debe mantenerse como conclusión vigente la lectura de la política v1.4. La v1.5 sustituye los compromisos y garantías anteriores relativos a su objeto (cláusula 23).

## 1. Hechos confirmados

La página oficial NGM Delayed Market Data declara:
- datos pre-trade y post-trade retrasados 15 minutos;
- disponibilidad de las últimas 72 horas;
- formato CSV;
- timestamps fecha/hora en UTC y fechas según Europe/Stockholm;
- uso no comercial gratuito;
- otros usos, incluidos productos/servicios comerciales, pueden estar sujetos a tarifas.

La política oficial Market Data Policy v1.5:
- es efectiva desde 01-10-2026;
- define Derived Information como trabajos derivados mediante manipulación matemática u otro procesamiento, incluida IA/ML, siempre que el resultado no sea idéntico total o parcialmente a Market Data;
- en 7.2 permite crear, usar, mostrar y distribuir Derived Information;
- en 7.3 dice que todo uso Non-Display y Derived Information requiere relación contractual directa con NGM y notificación previa según secciones 8 y 9;
- en 8 limita el requisito de relación contractual directa para el caso de datos Real-Time y aclara que no se requiere un Order Form separado cuando el destinatario sólo recibe datos Delayed o End-of-Day, con independencia del método de transmisión, porque el Vendor puede reportar y pagar el uso del Corporate Client;
- en 9.6 incluye cualquier uso de Derived Information entre los supuestos que el Corporate Client debe notificar; 9.7 prevé reporte mensual. La introducción de 9 aclara que el reporte directo por el Corporate Client se refiere a clientes que hayan firmado un Order Form;
- en 15.7 exime del pago por Display de datos Delayed/EOD salvo comercialización; 15.8 define comercialización como, entre otros supuestos, distribuir esos datos por una tarifa o usarlos para crear servicios de valor añadido que se ofrecen a clientes/terceros por una tarifa;
- en 25.5 permite continuar mostrando perpetuamente datos recibidos y pagados conforme a la política tras la terminación;
- en 12.1 exige conservar al menos tres años los registros/documentación relativos al uso o reporting para cumplimiento y auditoría. Esto no es una licencia de retención raw de los datos de mercado.

## 2. Interpretación para Market Radar

### Uso gratuito

El uso no comercial gratuito está confirmado en la página específica de datos retrasados. La cláusula 15.7 también confirma que no se paga por Display de Delayed/EOD salvo comercialización. No debe extrapolarse esa exención automáticamente a todo uso computacional o a cualquier Derived Information.

### Análisis cuantitativo y derivados

La política distingue Non-Display (definido respecto de Real-Time Data) de Derived Information. La sección 7.3 y la sección 9.6 mencionan Derived Information sin limitar expresamente el texto a Real-Time. A su vez, la sección 8 aclara que los destinatarios que sólo reciben Delayed/EOD no necesitan un Order Form separado, y la sección 15.7/15.8 regula la gratuidad de la visualización delayed/EOD, no de forma inequívoca el cálculo privado de derivados.

El Annex A clasifica como Other Usage ejemplos como quantitative analyses y herramientas impulsadas por IA dentro de Non-Display. Esa categoría se define para Non-Display y, por tanto, no debe aplicarse automáticamente a datos retrasados; pero tampoco permite concluir que el análisis privado de derivados esté exento de toda notificación o condición.

**Resultado:** la política v1.5 no ofrece base suficientemente inequívoca para aprobar el pipeline privado de Market Radar (ingesta automatizada, cálculo cuantitativo/indicadores/señales y retención). La notificación de Derived Information es una cuestión material que sigue abierta. No se debe contactar al proveedor para resolverla sin autorización expresa.

### Retención

La ventana de 72 horas es disponibilidad del portal, no permiso de archivo local. La cláusula 25.5 sólo concede visualización perpetua de datos recibidos y pagados conforme a la política; no acredita retención indefinida de ficheros gratuitos. La obligación de tres años de la cláusula 12.1 se refiere a registros de cumplimiento, no al dataset de mercado. No se ha encontrado una concesión expresa de retención indefinida de CSV raw ni de OHLCV derivados.

### Automatización y cobertura

La página confirma CSV descargable, pero la documentación pública revisada no establece una API, SFTP o mecanismo soportado de ingesta recurrente, ni permiso explícito para automatizar las descargas del portal. NGM declara operar en Suecia, Noruega, Dinamarca y Finlandia y ofrecer más de 60.000 instrumentos; esa cifra incluye equities, bonds, AIFs y derivatives, por lo que no demuestra cobertura amplia de acciones ordinarias.

## 3. Matriz de requisitos

| Requisito | Estado | Evidencia / limitación |
|---|---|---|
| Acceso gratuito no comercial | **Confirmado** | Página Delayed Market Data |
| Post-trade CSV | **Confirmado** | Página Delayed Market Data |
| Retraso 15 min | **Confirmado** | Página Delayed Market Data |
| Disponibilidad portal 72 h | **Confirmado** | No es retención del usuario |
| Timestamp UTC / fecha Stockholm | **Confirmado** | Página Delayed Market Data |
| Cobertura de acciones ordinarias | **Parcial / no cuantificada** | Más de 60.000 instrumentos incluye varias clases de activos |
| Esquema CSV versionado | **No resuelto** | No localizado |
| ISIN, MIC, ejecución, precio, cantidad, divisa, transaction ID y flags | **No resuelto** | Sin diccionario del fichero público |
| Cancelaciones/correcciones | **No resuelto** | Sin especificación de serialización y enlace a trades |
| Uso privado de derivados | **Condicionado / ambiguo** | 7.2 permite Derived Information; 7.3 y 9.6 introducen relación contractual/notificación sin delimitar inequívocamente delayed |
| Automatización recurrente | **No resuelto** | Sin interfaz soportada o autorización explícita localizada |
| Retención raw indefinida | **No resuelto** | 25.5 sólo perpetuidad de Display para datos recibidos y pagados |
| Retención indefinida de OHLCV derivados | **No resuelto** | Sin concesión expresa aplicable al uso gratuito |
| Coste de uso no comercial | **0 € publicado** | No equivale a aprobación contractual del caso completo |

## 4. Comparación con la investigación anterior

La investigación del 25-11-2026 utilizó Market Data Policy v1.4, efectiva desde 01-01-2026. La versión vigente localizada es la v1.5, efectiva desde 01-10-2026. La cláusula 23 de v1.5 reemplaza undertakings, representaciones y garantías anteriores sobre el objeto de la política.

La conclusión anterior de ambigüedad entre 7.3, 8 y 9.6 sigue siendo material, pero ahora debe basarse en la numeración y redacción de v1.5. La v1.5 aclara expresamente el tratamiento del Order Form para destinatarios que sólo reciben Delayed/EOD, pero no concede de forma inequívoca retención indefinida de raw/derivados ni elimina claramente la notificación de Derived Information.

## 5. Dictamen y siguientes condiciones

**NGM permanece como candidato condicionado, NO APROBADO para Market Radar.** No descartarlo como fuente potencial de precios retrasados no comerciales, pero no construir un adaptador ni conservar históricos.

Para reconsiderarlo se necesitaría:
1. documentación pública o autorización contractual clara sobre cálculo privado y reporting de Derived Information a partir de Delayed Data;
2. permiso claro para automatización recurrente del acceso/descarga;
3. permiso claro para conservar indefinidamente los CSV originales o, si se evita raw, los OHLCV derivados;
4. esquema oficial versionado, campos, flags, correcciones y cobertura por MIC/instrumento.

No se ha contactado con NGM, creado cuentas, descargado datos, ejecutado APIs ni consumido cuotas. No se ha emitido dictamen jurídico.

## Fuentes oficiales

- NGM Delayed Market Data: https://www.ngm.se/en/the-exchange/market-data/delayed
- NGM Resource Center (archivo documental y política v1.5 efectiva octubre 2026): https://www.ngm.se/en/resource-center
- NGM Market Data Policy v1.5 (effective 1 Oct 2026): https://7433279.fs1.hubspotusercontent-eu1.net/hubfs/7433279/Market%20Data%20Policy%20ver%201.5%20%28effective%201%20Oct_2026%29.pdf
- NGM Market Data Policy v1.4 (referencia histórica sustituida): https://www.ngm.se/hubfs/Market%20Data%20Policy%20ver%201.4%20-%20Final.pdf

## Limitaciones

Investigación documental exclusivamente. No se ha inspeccionado un CSV de NGM, no se ha probado el acceso automatizado, no se ha validado cobertura real ni se ha reconstruido OHLCV. No se ha comprobado si el price list de octubre 2026 contempla cargos/reporting específicos para Derived Information calculada exclusivamente desde delayed data. La política no se interpreta como dictamen jurídico.
