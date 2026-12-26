# ADR-0019 — Quién está conectado en clase

- **Estado:** Propuesta (falta que la responsable la confirme)
- **Fecha:** 2026-12-26
- **Decide:** responsable de producto

## Contexto
La responsable quiere distinguir en «Clase» a los estudiantes conectados de los que no. «Última actividad» solo cambia al entrar o resolver un reto: quien lleva diez minutos pensando parece ausente. La ADR-0008 descarta que cada estudiante publique su presencia por el canal en vivo, porque una clase que entra a la vez supera los 50 mensajes por segundo.

## Decisión
1. Mientras la certificación está a la vista, el dispositivo del estudiante avisa cada 25 segundos (`avisar_presencia`). Con la pantalla bloqueada o en otra aplicación deja de avisar.
2. El servidor guarda **solo el último aviso** (`avances.visto_en`), que reemplaza al anterior. No queda un historial de conexiones.
3. Está conectado quien avisó hace menos de 60 segundos, según el reloj del servidor (`conectados`). Lo ven su docente y la administradora, como el resto del avance.
4. «Conectado» se refiere a esa certificación, no a la plataforma ni a la videollamada.

## Alternativas consideradas
- **Presencia de Supabase Realtime:** es inmediata, pero choca con el límite anterior y usa una conexión por estudiante.
- **Usar la última actividad guardada:** no distingue a quien piensa de quien se fue.

## Consecuencias
- Con 300 estudiantes son unas 12 escrituras pequeñas por segundo. Falta medirlo en el servidor.
- Quien se va aparece conectado hasta un minuto más; quien bloquea el celular aparece desconectado aunque siga en la clase. No sirve para tomar asistencia.
- Es un dato nuevo del estudiante: se agregó al aviso de privacidad, que sigue en borrador.
- Esquema v18.
