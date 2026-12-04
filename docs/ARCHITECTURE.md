# Architecture — primera versión incremental

## 1. Objetivo

Convertir el prototipo visual existente en un radar privado funcional, sin esperar a resolver de antemano toda la cobertura USA/Europa. La arquitectura debe permitir entregar una primera vertical real y ampliar fuentes/modelos sin rehacer el producto.

## 2. Flujo funcional

Fuentes gratuitas autorizadas → ingesta EOD/noticias → normalización y control de calidad → features cuantitativas → interpretación de eventos con IA → reglas de señal y abstención → ledger histórico → interfaz del radar → evaluación posterior.

Separar claramente:
- datos observados (precio, volumen, timestamp, proveedor);
- features calculadas;
- hechos extraídos de fuentes;
- interpretaciones/hipótesis del modelo;
- decisiones deterministas;
- resultados posteriores.

## 3. Componentes por orden de implementación

1. **Instrument Master:** ticker, emisor, clase, mercado/MIC, ISIN cuando exista, moneda, zona horaria y vigencia del símbolo.
2. **Market Data Adapter:** un proveedor por adaptador; contrato normalizado OHLCV y metadatos de calidad/frescura.
3. **News/Event Adapter:** GDELT y fuentes primarias públicas; URL, título, publisher, timestamps y metadatos permitidos.
4. **Normalizer & Quality Gate:** fechas, moneda, duplicados, huecos, OHLC, volumen, ajustes y frescura.
5. **Feature Engine:** indicadores deterministas y niveles de precio versionados.
6. **Event Intelligence:** IA para clasificar y estructurar noticias; siempre conserva fuente y fragmento/cita permitido.
7. **Signal Engine:** reglas deterministas combinan features y eventos; el LLM no fija precios ni decide por sí solo comprar/vender.
8. **Signal Ledger:** registro append-only con snapshot, explicación, versiones y motivo de abstención.
9. **Evaluation:** seguimiento point-in-time y métricas sin sesgos retrospectivos.
10. **UI:** el prototipo existente se conecta a contratos reales progresivamente.

## 4. Estrategia de entrega

### Vertical slice 1
Un activo USA con datos EOD reales:
- descarga acotada mediante fuente gratuita autorizada;
- normalización y validación;
- cálculo de indicadores básicos;
- presentación en la ficha del activo;
- fuente, timestamp y frescura visibles.

### Vertical slice 2
Añadir noticias reales de ese emisor:
- metadatos/enlaces de fuentes permitidas;
- extracción estructurada con IA gratuita/local;
- separación de hechos e interpretación;
- explicación de posible impacto y horizonte.

### Vertical slice 3
Emitir señal completa:
- compra/espera/evitar;
- zona de entrada y máximo aceptable;
- objetivo e invalidación;
- tesis, riesgos, confianza y fuentes;
- abstención explícita cuando falten datos.

### Vertical slice 4
Persistencia del ledger y evaluación histórica, después ampliar activos y mercados.

## 5. Restricciones económicas y de datos

- Coste total: 0 €. Sólo planes gratuitos permanentes o acceso público gratuito sin riesgo de facturación.
- Excluir pruebas gratuitas que exijan tarjeta, créditos promocionales con caducidad o activación que pueda facturar.
- No utilizar servicios de pago ni exceder cuotas gratuitas.
- Verificar términos de automatización, almacenamiento, derivados, uso con IA y retención antes de integrar.
- No asumir que una web pública autoriza scraping. Preferir APIs oficiales, descargas oficialmente soportadas y fuentes primarias.
- Si no existe fuente europea apta, marcar el instrumento como no cubierto; no inventar ni sustituir silenciosamente el dato.
- No guardar claves en el repositorio ni imprimirlas en logs.

## 6. Arquitectura técnica provisional

Prioridad a ejecución local reproducible y despliegue estático/gratuito posterior. No seleccionar backend, base de datos, scheduler o proveedor LLM hasta demostrar que son necesarios y gratuitos dentro de límites reales.

- Frontend: mantener HTML/CSS/JS del prototipo inicialmente; evitar migración de framework sin beneficio concreto.
- Ingesta: scripts pequeños y testeables, con adaptadores desacoplados.
- Persistencia inicial: archivos estructurados o almacenamiento local sólo si cubre el uso individual y la trazabilidad; diseñar migración sin acoplar la UI.
- Automatización: GitHub Actions u otra opción gratuita sólo tras comprobar límites y disponibilidad.
- IA: preferencia por modelo local open-source; endpoint externo sólo si el tier es gratuito sin tarjeta y los términos permiten el uso.
- Notificaciones: posponer hasta que señales y evaluación funcionen.

## 7. Calidad y reproducibilidad

Cada observación debe incluir provider, endpoint, fetched_at, observed_at, timezone, currency, adjustment_basis y quality_status. No mezclar precios raw y adjusted en una misma serie. Detectar duplicados, fechas ausentes, OHLC incoherente, volumen negativo, stale data y cambios de símbolo.

Cada señal debe conservar el snapshot original y las versiones de reglas/modelo. No reescribir resultados pasados con información posterior.

## 8. Riesgos

- Cambios o suspensión de planes gratuitos.
- Cobertura incompleta y cuotas demasiado pequeñas.
- Feed IEX no equivalente a SIP consolidado.
- Datos europeos de venue-specific confundidos con mercado consolidado.
- Sesgos de survivorship/look-ahead y corporate actions.
- Alucinaciones del LLM, noticias duplicadas o antiguas.
- Límites de hosting gratuito y ejecuciones programadas no garantizadas.
- Retención o uso de datos fuera de licencia.

## 9. Decisiones pendientes

Primera fuente EOD USA, primera fuente europea apta, proveedor/modelo de IA gratuito, almacenamiento y automatización. Resolver cada decisión mediante una prueba acotada y un entregable funcional, no mediante investigación abierta sin criterio de salida.


## 10. Noticias y análisis local

Flujo por escaneo EOD:

1. `src/news/gdelt.mjs` hace una única consulta GDELT DOC combinada para el universo piloto. Filtra por antigüedad, URL, duplicados y asociación de titular; conserva sólo metadatos y `seenAt`.
2. `src/news/ollama.mjs` envía hasta 20 titulares/metadatos al endpoint local Ollama. El modelo devuelve un objeto JSON sujeto a JSON Schema y a validación estricta adicional.
3. El servidor aplica `applyNewsRiskGate` a cada símbolo. La IA no puede crear niveles ni convertir un estado técnico no comprador en compra. Sin noticias asociadas o sin modelo, BUY se degrada a WAIT.
4. Un riesgo negativo de alta materialidad sólo puede vetar/invalidar cuando la fuente pertenece a la allowlist primaria del mismo símbolo, el modelo tiene confianza ≥0,8 y no marca rumor ni necesidad de confirmación.

Los titulares son entrada no confiable. No se ejecutan instrucciones incluidas en artículos, no se descarga texto completo y no se persiste el resultado de IA en el ledger. El dominio primario potencial no prueba que el hecho esté confirmado. El modelo local por defecto es `qwen2.5:3b`; no se descarga automáticamente.


### 10.1 Filings primarios SEC

Si existe `SEC_USER_AGENT` local con identificador y email, `src/news/sec-filings.mjs` consulta secuencialmente los metadatos de los cinco emisores y descarga como máximo un documento principal reciente por empresa. Las peticiones se espacian; no hay reintentos. Se extraen hasta 3.000 caracteres, sólo en memoria, y se pasan al modelo local junto a los titulares GDELT. Sin configuración SEC se omite esa fuente sin afectar al resto del radar. El extracto no representa una lectura íntegra del filing.
