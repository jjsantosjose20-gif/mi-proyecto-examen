@echo off
title Bolivia Fitness Oficial - Servidor Local
echo Iniciando servidor de Bolivia Fitness Oficial...
where node >nul 2>nul
if %ERRORLEVEL% equ 0 (
    node server.js
) else (
    if exist "%APPDATA%\Antigravity\bin\agy-node.cmd" (
        call "%APPDATA%\Antigravity\bin\agy-node.cmd" server.js
    ) else (
        echo Abriendo index.html directamente en tu navegador por defecto...
        start "" index.html
    )
)
pause
