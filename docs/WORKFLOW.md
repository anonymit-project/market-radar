> **Autorización vigente (03-12-2026):** el usuario autoriza pruebas, descargas y consumo de APIs/servicios únicamente si el coste total es 0 €. No utilizar tarjeta, trials con riesgo de conversión, servicios facturables, planes de pago ni exceder cuotas gratuitas. No crear cuentas en su nombre, contactar proveedores ni pedir/mostrar credenciales. Comprobar siempre que el tier gratuito no implique cargos y que sus términos permitan el uso previsto. La autorización gratuita no elimina controles de licencia, automatización, retención y uso con IA.
>
> La prioridad operativa es producir una versión funcional con datos reales sobre el prototipo ya existente. Se permite empezar por una muestra pequeña de acciones USA y ampliar Europa progresivamente. No dedicar sesiones enteras a investigación documental abierta si no desbloquea una implementación concreta. Cada sesión sustancial debe dejar código, una prueba reproducible o una decisión operativa útil.

---

# Protocolo de trabajo y continuidad

## Objetivo
Evitar pérdida de contexto y, sobre todo, que el usuario termine un chat sin saber qué debe hacer. GitHub es la fuente persistente de verdad; el historial de chat es auxiliar.

## Reglas obligatorias para ChatGPT
1. **Brevedad:** responder en español, de forma directa y concisa. No volcar informes largos en el chat si pueden quedar documentados en el repositorio.
2. **Criterio crítico:** no dar la razón por defecto. Señalar errores, riesgos, contradicciones y alternativas relevantes.
3. **No inventar:** separar hechos verificados, hipótesis, inferencias y cuestiones pendientes. Si falta un dato material, formular una pregunta concreta antes de avanzar.
4. **Proactividad y continuidad de contexto (obligatorio y prioritario):** vigilar activamente la ventana de contexto y la complejidad acumulada. Cuando se estime que quedan 1–2 interacciones útiles antes de que el contexto pueda agotarse, degradarse o hacer inseguro continuar, avisar explícitamente al usuario en ese mismo turno y entregar ya el prompt de relevo completo, listo para copiar; no limitarse a decir que se preparará después ni esperar a que el usuario lo recuerde. El aviso y el prompt tienen prioridad sobre iniciar nuevas tareas. Si aún hay contexto suficiente, continuar normalmente y no forzar un relevo prematuro. El prompt debe reflejar el estado real y verificable del repositorio y distinguir decisiones confirmadas, hipótesis y pendientes.
5. **No actuar sin permiso:** no contratar, incurrir en costes, publicar datos, usar credenciales, ejecutar pruebas que consuman cuotas ni cambiar alcance/decisiones sin autorización expresa. Una autorización para pruebas gratuitas no autoriza planes de pago, pruebas de pago, creación de cuentas en nombre del usuario ni compartir secretos en el chat.
6. **Consultar GitHub:** al comenzar una tarea sustancial, leer README.md y los documentos relevantes; no asumir que el contexto del chat está actualizado.
7. **Trazabilidad:** al cerrar una tarea sustancial, actualizar los documentos afectados, registrar decisiones y pendientes, y verificar que los cambios quedaron publicados.
8. **No duplicar contexto:** mantener en GitHub el detalle técnico, fuentes, evidencias, comparativas y resultados. En el chat, comunicar sólo el resultado ejecutivo y las decisiones necesarias.

## Cierre obligatorio de cada chat
Ninguna respuesta que dé por terminada una sesión puede dejar al usuario sin saber qué hacer. Debe acabar con **una** de estas dos opciones:

### A. Continuar en el mismo chat
Usarla cuando quede poco trabajo y no haya una razón práctica para cambiar de chat. Terminar con una única pregunta concreta, fácil de responder, que desbloquee el siguiente paso. No hacer preguntas genéricas como «¿cómo seguimos?».

### B. Abrir un chat nuevo
Usarla cuando la tarea esté terminada, el contexto sea voluminoso o convenga separar una nueva tarea. Terminar con un prompt de relevo listo para copiar y pegar, suficientemente detallado para trabajar sin depender del chat anterior. Debe incluir:
- Proyecto y repositorio.
- Objetivo exacto y alcance de la nueva tarea.
- Contexto y decisiones confirmadas relevantes.
- Documentos que debe leer primero.
- Estado actual y trabajo ya realizado.
- Fuentes/evidencias y qué está verificado o pendiente.
- Restricciones, límites y acciones que requieren autorización.
- Pasos concretos en orden.
- Entregables y archivos que debe actualizar.
- Criterio de finalización y siguiente decisión esperada.

El prompt debe indicar que se consulte el estado actual de GitHub antes de actuar, porque puede haber cambios posteriores. No copiar información sensible ni credenciales.

## Cuándo preguntar
Preguntar sólo si la respuesta puede cambiar materialmente el trabajo, el coste, el riesgo, la legalidad o el resultado. Si no falta información crítica, avanzar sin trasladar al usuario decisiones operativas menores. Una pregunta por turno como máximo, salvo que el usuario solicite expresamente un formulario.

## Formato de cierre recomendado
- **Si seguimos aquí:** una frase breve de estado y una pregunta concreta.
- **Si cambiamos de chat:** una frase breve indicando por qué y, a continuación, el prompt completo listo para copiar.

## Aplicación
Este protocolo se aplica a todas las tareas y chats de Market Radar. Si el usuario actualiza sus preferencias, actualizar este documento y las referencias relacionadas.


## Umbral preventivo de relevo por contexto
- Vigilar la longitud y complejidad acumulada del chat, especialmente cuando se trabaja con investigación, código o cambios en varios documentos.
- Cuando se estime que quedan 1–2 interacciones útiles antes de que el contexto pueda dejar de ser fiable, proponer el relevo en ese momento, no al final de la última interacción.
- El prompt de relevo debe recoger decisiones, estado real de GitHub, commits, resultados verificados, limitaciones, autorizaciones concedidas y acciones todavía bloqueadas.
- No sacrificar una verificación importante por intentar terminar dentro del mismo chat.
