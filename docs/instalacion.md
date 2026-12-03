# Guía de instalación - TaskFlow

## 1. Introducción

Este documento describe los pasos necesarios para instalar,
configurar y ejecutar TaskFlow en un entorno local.

## 2. Requisitos previos

### Software

- Windows 10/11 o Linux.
- Git.
- Node.js 24 LTS.
- npm.
- Docker Desktop o Docker Engine.
- Docker Compose.
- Visual Studio Code (opcional).
- Cuenta de GitHub.

### Hardware recomendado

- Procesador de 4 núcleos.
- 8 GB de memoria RAM.
- 10 GB de almacenamiento disponible.
- Conexión a Internet.

## 3. Verificación del entorno

Ejecutar los siguientes comandos:

    node --version
    npm --version
    git --version
    docker --version
    docker compose version

Comprobar el funcionamiento de Docker:

    docker run hello-world

En Windows, si PowerShell bloquea la ejecución de npm,
se puede utilizar npm.cmd en lugar de npm.

## 4. Clonar el repositorio

    git clone https://github.com/Gabriel-Read5/taskflow-devops.git
    cd taskflow-devops

El repositorio es privado, por lo que se necesita
autorización para acceder al código fuente.

## 5. Instalación mediante Node.js

Instalar las dependencias:

    npm ci

Iniciar la aplicación:

    npm start

Acceder desde el navegador:

    http://localhost:3000

SQLite se inicializa automáticamente durante el arranque.

## 6. Instalación mediante Docker

Este es el método recomendado para ejecutar todos los
componentes del proyecto.

Si existe un servidor Node.js ejecutándose localmente,
debe detenerse antes de iniciar Docker.

Construir e iniciar los contenedores:

    docker compose up --build -d

Verificar los servicios:

    docker compose ps -a

## 7. Servicios disponibles

| Servicio | Puerto | Dirección |
|---|---|---|
| TaskFlow | 3000 | http://localhost:3000 |
| Prometheus | 9090 | http://localhost:9090 |
| Grafana | 3001 | http://localhost:3001 |
| Loki | 3100 | http://localhost:3100/ready |
| Alloy | 12345 | http://localhost:12345 |

## 8. Configuración de Grafana

Acceder a:

    http://localhost:3001

Credenciales iniciales:

- Usuario: admin
- Contraseña: admin

Cambiar la contraseña después del primer inicio de sesión.

Verificar las fuentes de datos:

- Prometheus: http://prometheus:9090
- Loki: http://loki:3100

Si alguna fuente no aparece automáticamente, agregarla
desde Connections > Data sources.

El dashboard exportado se encuentra en:

    monitoring/grafana/dashboard.json

Puede importarse desde Dashboards > New > Import.

La configuración exportada de las alertas se encuentra en:

    monitoring/grafana/alerts.yml

Para reutilizar las alertas se debe importar o aprovisionar
su configuración y verificar los identificadores de las
fuentes de datos y los puntos de contacto.

## 9. Ejecutar las pruebas automatizadas

    npm ci
    npm test
    npm run lint
    npm run test:coverage

El reporte de cobertura se genera dentro de:

    coverage/lcov-report/index.html

## 10. Configurar el Self-hosted Runner

El runner es necesario para realizar el despliegue
automatizado desde GitHub Actions.

En el repositorio acceder a:

Settings > Actions > Runners > New self-hosted runner.

Seleccionar Windows y arquitectura x64.

Ejecutar los comandos de descarga, extracción y
configuración proporcionados por GitHub.

Configuración utilizada:

- Nombre: taskflow-runner
- Etiqueta adicional: taskflow-deploy
- Directorio de trabajo: predeterminado
- Ejecución como servicio: No

Iniciar el runner:

    .\run.cmd

Verificar que aparezca en estado Idle dentro de GitHub.

Mantener Docker Desktop ejecutándose durante el despliegue.

No compartir los tokens de registro ni utilizar un runner
local con repositorios públicos o usuarios no confiables.

## 11. Detener los servicios

    docker compose down

Este comando conserva los volúmenes persistentes.

Para reiniciar los servicios:

    docker compose up -d

## 12. Solución de problemas

### Puerto 3000 ocupado

Detener el servidor Node.js local o identificar el proceso:

    netstat -ano | findstr :3000

### Contenedores que no inician

    docker compose ps -a
    docker compose logs --tail 50

### Loki no está listo

Consultar:

    http://localhost:3100/ready

El servicio puede necesitar un período de inicialización.

### Grafana muestra No data

Verificar el intervalo de tiempo, la fuente de datos
y el estado de los contenedores.

### GitHub Actions no realiza el despliegue

Comprobar que el runner esté conectado y que Docker
Desktop se encuentre ejecutándose.

## 13. Verificación final

La instalación se considera exitosa cuando:

- TaskFlow permite administrar tareas.
- La base de datos conserva la información.
- Las pruebas automatizadas terminan correctamente.
- Los cinco contenedores se encuentran ejecutándose.
- Prometheus recopila métricas.
- Grafana muestra información de monitoreo.
- Loki recibe los registros recopilados por Alloy.
- La alerta de disponibilidad funciona correctamente.
