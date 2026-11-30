# Confirmación del origen del CSV Nasdaq Nordic — 30-11-2026

## Confirmación del usuario

El usuario confirma que descargó el único fichero autorizado de Nokia Oyj (`nokia_20261125_210111.csv`) desde el componente **«Historical Prices Chart»** de la ficha de Nokia:

https://www.nasdaq.com/european-market-activity/shares/nokia?id=TX50063

Por tanto, la procedencia inmediata del fichero queda confirmada como una exportación del componente `Historical Prices Chart`, no como una descarga desde la tabla `Trades`.

## Qué queda aclarado y qué no

- **Confirmado por el usuario:** control de interfaz utilizado: `Historical Prices Chart`.
- **Descartado para este fichero:** atribuir su descarga al control `Trades` de la ficha.
- **No identificado:** producto de datos upstream, endpoint o servicio que alimenta el gráfico/exportación.
- **No documentado oficialmente para este fichero:** definición exacta de cada columna, moneda, unidad de volumen/turnover, alcance de Bid/Ask, MIC/venue cubierto, ajustes y reglas de agregación.
- **No acreditado:** permiso de automatización, non-display, retención histórica raw o derivada, backtesting y uso de los datos para señales.

La documentación Nasdaq MiFID II describe por separado el CSV descargable de la tabla `Trades` como operaciones individuales del día actual con retraso. El fichero recibido, con seis registros diarios agregados y once columnas, no corresponde a esa descripción. La confirmación del usuario resuelve el control de interfaz, pero no permite inferir el producto upstream ni sus condiciones de uso.

## Dictamen del piloto

Se mantiene el resultado anterior: el CSV superó controles estructurales y aritméticos básicos sin anomalías críticas detectadas. Esto no demuestra exactitud, completitud, cobertura de mercado ni fiabilidad del volumen.

**Nasdaq Nordic no queda aprobado** como fuente para producción, señales basadas en volumen, automatización ni retención histórica. No se amplía la muestra ni se solicitan nuevas descargas.

## Siguiente trabajo

Cerrar este subtema con el origen inmediato identificado. Continuar la investigación documental de fuentes europeas, priorizando Euronext y sus derechos/condiciones de uso privado. No contactar con proveedores, crear cuentas, descargar datos, llamar APIs, consumir cuotas ni incurrir en costes sin autorización expresa.
