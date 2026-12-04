# Next Steps — ejecución funcional

## Objetivo de producto confirmado

Una interfaz muy sencilla, sin scores ni explicaciones técnicas en primer plano:
- **COMPRAR:** mostrar el precio máximo de entrada.
- **MANTENER / ESPERAR:** no actuar.
- **VENDER:** mostrar el precio objetivo de salida de una señal previa.
- Si faltan datos o la evidencia es contradictoria, no emitir señal.

La IA interpretará noticias/resultados y aportará contexto, pero los precios y niveles los calculará el motor determinista. No usar IA para inventar precios ni para convertir titulares ambiguos en órdenes. Coste total obligatorio: 0 €.

## Estado actual — 04-12-2026

- [x] Prototipo visual conservado como base.
- [x] Integración Alpaca IEX EOD.
- [x] Escaneo piloto multi-símbolo: NVDA, MSFT, META, AMZN y CNI (Canadian National Railway, ticker USA).
- [x] Una petición multi-símbolo por escaneo; no paginar automáticamente.
- [x] Motor técnico experimental `technical-v0.1`.
- [x] Ledger local en `data/radar-history.json`, ignorado por Git; conserva señales, niveles y retornos porcentuales, no barras OHLCV.
- [x] Cierre de señal simulado al tocar objetivo/stop o invalidarse la condición técnica. Si una vela diaria toca objetivo y stop, se asume primero el stop.
- [x] Evaluación forward a 1/5/10/30/90 observaciones posteriores.
- [x] La interfaz deja de presentar oportunidades e histórico ficticios.
- [x] Tests unitarios para motor y ledger añadidos.

### Limitaciones actuales que no deben ocultarse

- La estrategia aún no está validada con backtesting fuera de muestra.
- Los retornos forward se miden desde el cierre observado al emitir la señal; no equivalen a rentabilidad ejecutable ni garantizan que una orden limitada se hubiera llenado.
- El histórico avanza sólo cuando el servidor consulta y observa una nueva sesión. Si el ordenador está apagado o el proceso se detiene, se pierden observaciones de esos días.
- Alpaca IEX es un feed parcial, no el volumen consolidado.
- Todavía no hay interpretación de noticias con IA, benchmark, alertas Telegram/email ni ejecución en la nube.
- El motor actual es técnico; no presentar sus señales como fiables hasta completar validación y análisis de eventos.

## Próximos hitos

### 1. Verificación de la integración
- [ ] Ejecutar `node --test` con los nuevos tests de ledger.
- [ ] Arrancar el servidor y comprobar que el endpoint `/api/radar` devuelve datos de los cinco símbolos.
- [ ] Revisar el ledger generado localmente, sin subirlo al repositorio.
- [ ] Confirmar los términos aplicables de Alpaca para automatización y conservación de derivados.

### 2. Inteligencia de noticias con IA local gratuita
- [ ] Fuente de descubrimiento: GDELT y fuentes primarias públicas, sin scrapear texto protegido.
- [ ] Evaluar un modelo local gratuito (p. ej. Ollama) sin depender de un endpoint con facturación o tarjeta.
- [ ] Extraer JSON validado: empresa/ticker, fecha del hecho y publicación, hecho confirmado, catalizador/riesgo, dirección, horizonte, materialidad, confianza, fuente y URL.
- [ ] Separar noticia original, hecho verificado e interpretación del modelo.
- [ ] Deduplicar y detectar noticias antiguas, rumores, artículos sindicados y relaciones indirectas.
- [ ] Una noticia positiva no puede activar compra por sí sola; un evento material negativo puede bloquear una compra o cerrar una señal.
- [ ] Si el modelo local no está disponible o no supera controles, marcar contexto de noticias como no disponible y no inventar una lectura.

### 3. Motor combinado y validación
- [ ] Versionar la estrategia combinada técnico + eventos.
- [ ] Construir backtest sin look-ahead, con ajustes corporativos, benchmark y costes.
- [ ] Distinguir backtest, seguimiento prospectivo y paper trading.
- [ ] Medir acierto de objetivos, stops, rentabilidad, drawdown, benchmark y número de señales.
- [ ] No llamar «fiable» al sistema sin muestra suficiente y resultados fuera de muestra.

### 4. Automatización y notificaciones
- [ ] Mantener escaneo diario gratuito sin depender de que el PC esté encendido, sólo si se encuentra un servicio realmente gratuito y sin riesgo de facturación.
- [ ] Telegram/email únicamente al titular y sólo si coste y términos son cero.
- [ ] Evitar duplicados: notificar sólo cambios reales de estado y nuevas señales.

## Restricciones

- No modificar `main`, no hacer merge y trabajar sólo en `research/explorer-design-2026-11-24`.
- No contratar, añadir tarjetas, activar trials, crear cuentas por el usuario ni consumir cuotas de pago.
- No subir `.env.local`, credenciales ni `data/radar-history.json`.
- No almacenar OHLCV crudo.
- No publicar datos o señales.
- No ejecutar operaciones.
- No volver a abrir investigación europea amplia salvo que desbloquee una integración concreta.

## Criterio de finalización

El producto estará listo para seguimiento prospectivo cuando el escaneo diario, el ledger, la interpretación de noticias, la decisión combinada y la evaluación estén integrados y probados. La validez de la estrategia se decidirá con resultados observados, no por superar tests de software.
