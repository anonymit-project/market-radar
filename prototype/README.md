# Market Radar — prototipo visual

Prototipo de interfaz independiente con un primer vertical slice local. **Sólo la ficha de NVDA puede mostrar datos EOD reales de Alpaca IEX cuando se configuran las claves Paper; el resto de activos y pantallas siguen siendo ficticios.** No se emiten señales ni recomendaciones.

## Abrir en escritorio

1. Descarga el repositorio (Code → Download ZIP) o clónalo.
2. Abre la carpeta `prototype/`.
3. Para revisar únicamente el diseño, abre `index.html` directamente. Para consultar NVDA con datos reales, sigue la sección «Datos EOD reales» y arranca el servidor Node local; abrir el archivo directamente sólo muestra el prototipo demo.

## Revisar el diseño móvil

- En Chrome o Edge de escritorio: abre `index.html`, pulsa F12 y activa el modo dispositivo (Ctrl+Shift+M). Prueba anchos de móvil y tablet.
- En un teléfono real, puedes servir temporalmente esta carpeta desde tu ordenador con cualquier servidor estático local y abrir desde el móvil la dirección local del ordenador. No requiere dejar un servidor encendido permanentemente. Ambos dispositivos deben estar en la misma red.

Para verlo en un teléfono real desde Windows, si tienes Python instalado, abre PowerShell en la carpeta raíz del repositorio y ejecuta:

```powershell
py -m http.server 8000 --directory prototype
```

Con el ordenador y el móvil conectados a la misma Wi-Fi, consulta la dirección IPv4 del ordenador con `ipconfig` y abre `http://IP-DEL-ORDENADOR:8000` en el móvil. Al terminar, detén el servidor con Ctrl+C. Si Windows solicita permiso, permite el acceso sólo en redes privadas.

## Navegación incluida

- Radar: tarjetas de oportunidad con score y niveles ilustrativos.
- Histórico de señales: registro de alertas, entregas simuladas por Telegram y resultados a 1/5/10/30/90 días frente a benchmark.
- Universo de activos: los 12 instrumentos de seguimiento y buscador.
- Ficha de activo: gráfico, indicadores, niveles, explicación y eventos.
- Noticias y alertas: separación visual entre hecho e interpretación y preferencias ilustrativas.

Los controles son únicamente demostrativos. Algunos cambian de vista, filtran o muestran mensajes; no guardan información ni llaman a servicios externos.

## Límites deliberados

- Interfaz HTML, CSS y JavaScript sin framework. Un servidor Node local sirve la interfaz y consulta Alpaca para NVDA.
- No hay base de datos, login ni persistencia. La única conexión de datos es Alpaca IEX para NVDA y se ejecuta localmente.
- Se normalizan barras y se calculan indicadores descriptivos para NVDA; todavía no hay lógica de inversión ni cálculo de señales.
- No se incluye gestor de cartera: el foco del producto es el radar y la evaluación objetiva de sus señales. El histórico es también una maqueta con resultados ficticios, no un backtest real.


## Datos EOD reales — primera integración

La ficha de NVDA consulta barras EOD reales de Alpaca IEX. Los demás activos y las pantallas Radar/Histórico/Noticias siguen siendo ejemplos ficticios. La ficha NVDA no muestra niveles ni señales simuladas.

### Requisitos y claves

- Node.js 18 o superior (sin dependencias externas).
- Una cuenta Paper Only gratuita de Alpaca creada por el titular y sus claves Paper. No hace falta operar ni depositar dinero. Si el alta solicita tarjeta o cualquier compromiso de pago, detenerse.
- Copiar `.env.local.example` a `.env.local` en la raíz y completar `ALPACA_API_KEY` y `ALPACA_API_SECRET`. Nunca compartirlas ni subirlas a GitHub.

### Arranque

Desde la raíz del repositorio:

```powershell
node scripts/market-radar-server.mjs
```

Abrir `http://127.0.0.1:8787`, entrar en Universo de activos y seleccionar NVDA. La consulta se realiza al abrir esa ficha. El servidor escucha sólo en localhost, no mantiene caché ni escribe barras ni claves a disco. El feed IEX es parcial, no consolidado. Si faltan credenciales o los datos no superan los controles, la ficha se abstiene.

### Pruebas

```powershell
node --test tests/alpaca-market-data.test.mjs
```

Las pruebas usan barras sintéticas sólo para probar normalización, calidad e indicadores; no se muestran como cotizaciones.
