# Manual de operaciones - TaskFlow

## 1. Objetivo

Proporcionar procedimientos para administrar,
monitorear y solucionar problemas de TaskFlow.

## 2. Iniciar el sistema

    docker compose up -d

Verificar los servicios:

    docker compose ps -a

## 3. Detener el sistema

    docker compose down

Para detener únicamente TaskFlow:

    docker compose stop app

Para restaurarlo:

    docker compose start app

## 4. Actualizar la aplicación

Modificar el código y ejecutar:

    git add .
    git commit -m "Descripción del cambio"
    git push origin main

GitHub Actions ejecutará las validaciones y
el despliegue automatizado.

El runner debe permanecer conectado.

## 5. Consultar registros

Consultar los registros de la aplicación:

    docker compose logs --tail 50 app

Consultar todos los servicios:

    docker compose logs --tail 50

Consultar registros en tiempo real:

    docker compose logs -f app

## 6. Monitoreo con Prometheus

Acceder a:

    http://localhost:9090/targets

Comprobar que el target taskflow aparezca como UP.

Prometheus recopila las métricas cada cinco segundos.

## 7. Dashboard de Grafana

Acceder a:

    http://localhost:3001

El dashboard contiene seis indicadores:

1. Estado de la aplicación.
2. Total de solicitudes HTTP.
3. Solicitudes por segundo.
4. Tiempo promedio de respuesta.
5. Consumo de memoria.
6. Uso de CPU.

Se recomienda seleccionar Last 5 minutes
y una actualización automática de 5 segundos.

## 8. Consultar logs centralizados

En Grafana seleccionar:

Explore > Loki > Code.

Ejecutar la consulta LogQL:

    {job="taskflow"}

Seleccionar Last 15 minutes.

Los registros contienen información estructurada
de las solicitudes HTTP procesadas por TaskFlow.

## 9. Verificar Grafana Alloy

Acceder a:

    http://localhost:12345

Comprobar que los componentes aparezcan como Healthy:

- discovery.docker.containers
- discovery.relabel.taskflow
- loki.source.docker.taskflow
- loki.write.local

## 10. Gestión de alertas

La alerta TaskFlow Server Down utiliza la consulta:

    up{job="taskflow"}

Estados:

- Normal: aplicación disponible.
- Pending: condición de fallo detectada.
- Firing: condición mantenida durante el período configurado.

### Simular una interrupción

    docker compose stop app

Consultar Grafana:

Alerting > Alert rules.

Verificar que la alerta alcance el estado Firing.

### Restaurar el servicio

    docker compose start app

Comprobar que la alerta regrese al estado Normal.

Las notificaciones externas por correo requieren
una configuración SMTP adicional.

## 11. Persistencia de datos

Docker Compose administra los siguientes volúmenes:

- taskflow-data
- prometheus-data
- grafana-data
- loki-data
- alloy-data

Estos volúmenes permiten conservar los datos
cuando se reemplazan los contenedores.

No ejecutar docker compose down -v salvo que
se desee eliminar los datos almacenados.

## 12. Copia de seguridad de SQLite

Detener temporalmente la aplicación:

    docker compose stop app

Copiar la base de datos:

    docker cp taskflow-app:/app/data/taskflow.db ./taskflow-backup.db

Restaurar el funcionamiento:

    docker compose start app

Guardar la copia de seguridad en una ubicación segura.

Este procedimiento presupone que SQLite ha cerrado
correctamente sus conexiones y no mantiene cambios
pendientes en archivos WAL.

## 13. Resolución de incidentes

### TaskFlow no responde

    docker compose ps -a
    docker compose logs --tail 50 app

### Prometheus no recopila métricas

Verificar:

    http://localhost:3000/metrics
    http://localhost:9090/targets

### Loki no recibe registros

    docker compose logs --tail 50 loki
    docker compose logs --tail 50 alloy

Verificar que Alloy pueda acceder al motor Docker.

### Grafana no muestra información

Comprobar:

- Fuente de datos seleccionada.
- Intervalo de tiempo.
- Estado de Prometheus y Loki.
- Consultas PromQL o LogQL.

### Pipeline fallido

Consultar la pestaña Actions de GitHub.

Identificar el trabajo y el paso que presentó
el error antes de modificar la configuración.

## 14. Recuperación manual de una versión anterior

Consultar el historial de cambios:

    git log --oneline

Identificar el commit que introdujo el problema.

Crear una reversión:

    git revert ID_DEL_COMMIT
    git push origin main

El pipeline validará y desplegará el nuevo commit.

Este procedimiento revierte cambios de código,
pero no restaura automáticamente la base de datos.

## 15. Buenas prácticas

- Mantener las dependencias actualizadas.
- Ejecutar las pruebas antes de publicar cambios.
- Revisar los registros periódicamente.
- Conservar copias de seguridad.
- No almacenar contraseñas o tokens en GitHub.
- Restringir el acceso al Self-hosted Runner.
- Detener el runner cuando no sea necesario.
- Documentar los incidentes y sus soluciones.
