@echo off
REM Activates project-local Node.js and Google Cloud CLI for the current CMD session.
REM Usage: use-env.bat

set "PROJECT_ROOT=%~dp0"
set "PATH=%PROJECT_ROOT%.tools\node;%PROJECT_ROOT%.tools\google-cloud-sdk\bin;%PATH%"
set "CLOUDSDK_CONFIG=%PROJECT_ROOT%.gcloud"

echo Entorno local activado para este proyecto.
node -v
