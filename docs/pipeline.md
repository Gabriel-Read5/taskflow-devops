# Documentación del Pipeline CI/CD - TaskFlow

## 1. Objetivo

Automatizar el proceso de validación, construcción
y despliegue de TaskFlow utilizando GitHub Actions.

## 2. Ubicación del pipeline

    .github/workflows/ci-cd.yml

## 3. Eventos de ejecución

El pipeline se activa mediante:

- Push a la rama main.
- Pull request dirigido a main.
- Ejecución manual mediante workflow_dispatch.

El despliegue automatizado se realiza únicamente
cuando se ejecuta un push a la rama main.

## 4. Arquitectura del pipeline

```mermaid
flowchart TD
    A[Git Push] --> B[Continuous Integration]
    B --> C{Validaciones exitosas}
    C -->|No| D[Detener pipeline]
    C -->|Si| E[Docker Build and Validation]
    E --> F{Contenedor funcional}
    F -->|No| D
    F -->|Si| G[Continuous Deployment]
    G --> H[Self-hosted Runner]
    H --> I[Docker Compose]
    I --> J[TaskFlow actualizado]
```

## 5. Continuous Integration

Esta etapa se ejecuta en un servidor Ubuntu
administrado por GitHub.

Actividades:

1. Descargar el código fuente.
2. Configurar Node.js 24.
3. Instalar las dependencias mediante npm ci.
4. Ejecutar ESLint.
5. Ejecutar las pruebas automatizadas.
6. Generar el reporte de cobertura.
7. Publicar el reporte como artefacto.

Si alguna actividad obligatoria falla, el pipeline
no continúa hacia la construcción de Docker.

## 6. Docker Build and Validation

Actividades:

1. Construir la imagen Docker de TaskFlow.
2. Iniciar un contenedor temporal.
3. Consultar el endpoint /health.
4. Consultar el endpoint /api/tasks.
5. Mostrar los registros del contenedor.
6. Eliminar el contenedor temporal.

Esta etapa comprueba que la aplicación puede
ejecutarse dentro de un entorno contenerizado.

## 7. Continuous Deployment

El despliegue se ejecuta mediante un Self-hosted
Runner configurado en Windows.

Etiquetas del runner:

- self-hosted
- Windows
- X64
- taskflow-deploy

Actividades:

1. Descargar la versión del repositorio.
2. Verificar la disponibilidad de Docker.
3. Construir y actualizar los servicios.
4. Verificar el endpoint /health.
5. Verificar la API REST.
6. Mostrar el estado de los contenedores.
7. Consultar los registros de la aplicación.

Comando principal:

    docker compose -p taskflow-devops up --build -d

El nombre fijo del proyecto permite conservar
los volúmenes persistentes entre despliegues.

## 8. Pruebas automatizadas

Se implementaron:

- 8 pruebas unitarias.
- 7 pruebas de integración.
- Análisis estático mediante ESLint.

Resultados de cobertura inicial:

| Indicador | Resultado |
|---|---|
| Sentencias | 94.33% |
| Ramas | 70.83% |
| Funciones | 100% |
| Líneas | 94.33% |

Estos resultados corresponden a la versión anterior
a la incorporación del módulo de métricas.

## 9. Resultados del pipeline

La ejecución numero 3 demostró el funcionamiento
completo del pipeline CI/CD.

| Etapa | Duración |
|---|---|
| Continuous Integration | 13 segundos |
| Docker Build and Validation | 23 segundos |
| Continuous Deployment | 28 segundos |
| Duración total | 1 minuto y 12 segundos |

Resultado: Success.

La duración total incluye los tiempos de coordinación
entre los trabajos de GitHub Actions.

## 10. Desafíos y soluciones

### Error de conexión durante la validación Docker

Problema:

La primera ejecución presentó el código de salida
56 durante la validación del contenedor.

Solución:

Se aumentaron los reintentos de curl, se habilitaron
reintentos ante errores adicionales y se utilizó
la dirección IPv4 127.0.0.1.

Resultado:

El siguiente pipeline terminó correctamente.

### Interrupción del despliegue

Problema:

Durante la incorporación de Loki y Alloy, el trabajo
de despliegue fue cancelado durante Checkout repository.

Solución:

Se reinició el runner y se repitió la ejecución.

Resultado:

Las tres etapas finalizaron correctamente.

No se determinó la causa raíz exacta de la cancelación.

## 11. Artefactos

GitHub Actions almacena el reporte de cobertura
como un artefacto denominado coverage-report.

El período de conservación configurado es de 14 días.

## 12. Seguridad

- Repositorio privado.
- Permisos de lectura para el workflow.
- Runner local con acceso restringido.
- Credenciales temporales de checkout.
- Aplicación ejecutada como usuario no privilegiado.
- Servicios accesibles únicamente desde localhost.

## 13. Limitaciones

El despliegue depende de la disponibilidad del
equipo local y Docker Desktop.

No se ha implementado rollback automático.

La validación automatizada comprueba TaskFlow,
pero no verifica individualmente todos los
servicios de monitoreo.

El despliegue reconstruye la imagen localmente
en lugar de distribuir la misma imagen validada
mediante un registro de contenedores.

## 14. Conclusión

El pipeline implementado permite automatizar
la integración, validación y actualización de
TaskFlow, reduciendo la intervención manual
y detectando errores antes del despliegue.
