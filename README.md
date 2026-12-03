# TaskFlow – Proyecto DevOps CI/CD

## Descripción del proyecto

TaskFlow es una aplicación web de gestión de tareas desarrollada
como proyecto académico para demostrar la implementación de un
pipeline DevOps completo, integrando desarrollo de software,
pruebas automatizadas, contenerización, integración continua,
despliegue continuo y monitoreo.

La aplicación permite crear, consultar, completar, reabrir
y eliminar tareas mediante una interfaz web moderna.

## Objetivos

- Desarrollar una aplicación web funcional.
- Implementar control de versiones mediante Git y GitHub.
- Automatizar las pruebas y el análisis estático del código.
- Contenerizar la aplicación utilizando Docker.
- Implementar un pipeline CI/CD mediante GitHub Actions.
- Automatizar el despliegue mediante un Self-hosted Runner.
- Implementar métricas, logs centralizados y alertas.

## Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| HTML, CSS y JavaScript | Frontend |
| Node.js | Entorno de ejecución |
| Express | Backend y API REST |
| SQLite | Base de datos |
| Git y GitHub | Control de versiones |
| GitHub Actions | Pipeline CI/CD |
| Docker | Contenerización |
| Docker Compose | Administración de contenedores |
| Jest | Pruebas unitarias |
| Supertest | Pruebas de integración |
| ESLint | Análisis estático |
| Pino | Generación de logs |
| Prometheus | Recopilación de métricas |
| Grafana | Visualización y alertas |
| Loki | Centralización de logs |
| Grafana Alloy | Recopilación de logs |

## Arquitectura

```mermaid
flowchart TD
    A[Desarrollador] --> B[GitHub]
    B --> C[GitHub Actions]
    C --> D[ESLint y Jest]
    D --> E[Docker Build]
    E --> F[Self-hosted Runner]
    F --> G[Docker Compose]
    G --> H[TaskFlow]
    H --> I[SQLite]
    H --> J[Prometheus]
    H --> K[Grafana Alloy]
    K --> L[Loki]
    J --> M[Grafana]
    L --> M
    M --> N[Alertas]
```

## Requisitos previos

- Git.
- Node.js 24 LTS para desarrollo local.
- Docker Desktop.
- Docker Compose.
- Cuenta de GitHub con acceso al repositorio.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Gabriel-Read5/taskflow-devops.git
cd taskflow-devops
```

Construir e iniciar los contenedores:

```bash
docker compose up --build -d
```

Comprobar el estado:

```bash
docker compose ps
```

## Servicios disponibles

| Servicio | Dirección |
|---|---|
| TaskFlow | http://localhost:3000 |
| Health Check | http://localhost:3000/health |
| API REST | http://localhost:3000/api/tasks |
| Métricas | http://localhost:3000/metrics |
| Prometheus | http://localhost:9090 |
| Grafana | http://localhost:3001 |
| Loki | http://localhost:3100/ready |
| Alloy | http://localhost:12345 |

## API REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/tasks | Obtener tareas |
| POST | /api/tasks | Crear una tarea |
| PATCH | /api/tasks/:id | Actualizar estado |
| DELETE | /api/tasks/:id | Eliminar una tarea |
| GET | /health | Verificar disponibilidad |
| GET | /metrics | Consultar métricas |

## Pruebas automatizadas

Instalar las dependencias:

```bash
npm ci
```

Ejecutar las pruebas:

```bash
npm test
```

Ejecutar el análisis estático:

```bash
npm run lint
```

Generar el reporte de cobertura:

```bash
npm run test:coverage
```

### Resultados obtenidos

Durante la implementación inicial se obtuvieron los siguientes
resultados:

| Indicador | Resultado |
|---|---|
| Pruebas unitarias | 8 exitosas |
| Pruebas de integración | 7 exitosas |
| Total de pruebas | 15 exitosas |
| Cobertura de sentencias | 94.33% |
| Cobertura de ramas | 70.83% |
| Cobertura de funciones | 100% |
| Cobertura de líneas | 94.33% |

Estos porcentajes corresponden a la medición realizada antes de
incorporar el módulo de monitoreo.

## Pipeline CI/CD

El pipeline está definido en:

.github/workflows/ci-cd.yml

Está compuesto por tres trabajos principales:

1. Continuous Integration.
2. Docker Build and Validation.
3. Continuous Deployment.

La integración continua realiza la instalación de dependencias,
el análisis estático, las pruebas automatizadas y la generación
del reporte de cobertura.

La segunda etapa construye una imagen Docker y verifica el
funcionamiento de la aplicación dentro de un contenedor.

La tercera etapa realiza el despliegue automático mediante
un Self-hosted Runner configurado en Windows.

El despliegue se ejecuta cuando se envían cambios a la rama main
y las etapas anteriores terminan correctamente.

## Monitoreo

Prometheus recopila las métricas de TaskFlow cada cinco segundos.

Grafana permite visualizar los siguientes indicadores:

- Disponibilidad del servidor.
- Total de solicitudes HTTP.
- Solicitudes por segundo.
- Tiempo promedio de respuesta.
- Consumo de memoria.
- Uso de CPU.

## Logs centralizados

Pino genera registros estructurados en formato JSON.

Grafana Alloy recopila los registros del contenedor TaskFlow
y los transmite a Loki para su almacenamiento y consulta.

Los registros pueden visualizarse desde Grafana Explore mediante:

```logql
{job="taskflow"}
```

## Alertas

Se ha configurado una alerta denominada TaskFlow Server Down.

Su objetivo es detectar cuando Prometheus no puede recopilar
las métricas de la aplicación.

Consulta utilizada:

```promql
up{job="taskflow"}
```

La alerta se activa cuando el valor permanece por debajo de 1
durante el período configurado.

## Persistencia de datos

Docker Compose utiliza volúmenes persistentes para conservar:

- Base de datos SQLite.
- Métricas de Prometheus.
- Configuración de Grafana.
- Registros de Loki.
- Estado de Grafana Alloy.

Para detener los servicios sin eliminar los datos:

```bash
docker compose down
```

No utilizar docker compose down -v salvo que se desee eliminar
los volúmenes y sus datos.

## Documentación adicional

- [Guía de instalación](docs/instalacion.md)
- [Documentación del pipeline](docs/pipeline.md)
- [Manual de operaciones](docs/operaciones.md)

Las configuraciones exportadas de Grafana están disponibles
en monitoring/grafana y pueden importarse según sea necesario.

## Seguridad y limitaciones

El proyecto está diseñado para un entorno académico local.

Los servicios se encuentran vinculados a la dirección local
127.0.0.1.

El Self-hosted Runner debe utilizarse exclusivamente con un
repositorio privado y colaboradores de confianza.

El despliegue requiere que Docker Desktop y el runner estén
ejecutándose.

Grafana Alloy utiliza el socket de Docker, por lo que dispone
de acceso privilegiado al motor de contenedores.

No se ha implementado un sistema de rollback automático
ni notificaciones externas mediante SMTP.

## Conclusión

TaskFlow demuestra la integración de las principales prácticas
DevOps dentro del ciclo de vida de una aplicación web.

La automatización de las pruebas, construcción, despliegue y
monitoreo permite mejorar la calidad del software, reducir
errores manuales y facilitar la detección de fallos.
