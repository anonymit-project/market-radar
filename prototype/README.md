# Market Radar — aplicación local

La interfaz original del prototipo se conserva como base visual, pero el radar principal y el histórico ya se alimentan de datos reales del piloto. No abrir `index.html` directamente: la aplicación necesita el servidor Node.

## Requisitos

- Node.js 18 o superior.
- Cuenta Alpaca Paper del titular y claves guardadas localmente en `.env.local`.
- No introducir claves en el navegador, el chat ni GitHub. Si un alta o función solicita tarjeta o pago, detenerse.

## Arranque en Windows

Desde PowerShell, en la carpeta raíz del repositorio:

```powershell
node --test
node scripts/market-radar-server.mjs
```

Abrir http://127.0.0.1:8787. El servidor escucha sólo en localhost.

El proceso realiza un escaneo al arrancar y vuelve a comprobar cada 30 minutos. Sólo solicita barras cuando cambia la sesión EOD disponible. Para registrar cada sesión, el ordenador y el proceso deben permanecer encendidos.

## Universo real piloto

- NVDA — NVIDIA
- MSFT — Microsoft
- META — Meta Platforms
- AMZN — Amazon
- CNI — Canadian National Railway (cotización USA)

Se usa Alpaca IEX con barras diarias ajustadas por splits. IEX es un feed parcial, no consolidado. La aplicación muestra fuente y fecha de cierre y no mezcla activos sin datos válidos.

## Señales

- **COMPRAR:** precio máximo de entrada.
- **MANTENER:** objetivo de venta e invalidación de una señal de compra previa.
- **ESPERAR / NO COMPRAR:** no hay entrada válida.

La venta se registra al alcanzar objetivo, stop o invalidación técnica. Si una vela toca objetivo y stop, se presupone primero el stop, por prudencia. No presupone que el titular tenga la acción en cartera ni ejecuta órdenes.

## Histórico local

Las señales y evaluaciones se guardan en `data/radar-history.json`, carpeta ignorada por Git. No se sube a GitHub. Se almacenan los eventos y retornos porcentuales derivados, no las barras OHLCV originales.

Se calculan retornos desde el cierre observado en el momento de la señal a 1/5/10/30/90 sesiones observadas. No son rentabilidades ejecutables ni fills reales. Si el servidor está apagado, no se registran las sesiones omitidas.

## Límites importantes

- Motor técnico `technical-v0.1` experimental, aún sin backtesting.
- La capa de noticias e IA todavía no está implementada.
- No hay benchmark, alertas Telegram/email ni ejecución en la nube.
- El histórico prospectivo necesita que el servidor esté encendido.
- Las pruebas unitarias verifican el software, no que la estrategia sea rentable.



## Conexión Worker futura

prototype/app.js acepta window.MARKET_RADAR_API_URL como origen de API (con /api/radar). Vacío mantiene el servidor local de hoy. Para Pages y API en dominios distintos se requiere Access en ambos y UI_ORIGIN exacto en Worker. El slice API no dispone aún de historial prospectivo y no debe desplegarse antes de probar privacidad y CORS.
