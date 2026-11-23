@echo off
echo ============================================================================
echo   EDUCARESPONDE - CONFIGURAR SEPARACION POR COLEGIO Y ROLES EN MOODLE
echo ============================================================================
echo.

set "PHP_SCRIPT=%~dp0configurar_roles_moodle.php"
set "PHP_EXE="

for /d %%P in ("C:\laragon\bin\php\php*") do (
    if exist "%%P\php.exe" (
        set "PHP_EXE=%%P\php.exe"
    )
)

if "%PHP_EXE%"=="" goto :NO_PHP

echo [1/2] Ejecutando configuracion oficial de Colegio, Cohortes y 3 Roles...
"%PHP_EXE%" "%PHP_SCRIPT%"
if errorlevel 1 goto :PHP_ERROR

echo.
echo [2/2] Actualizando respaldo database\moodle_backup.sql...
call "%~dp0respaldar_moodle.bat"

echo.
echo ============================================================================
echo   LISTO! YA PUEDES PROBAR EL LOGIN UNICO EN http://moodle.test/login/index.php
echo   (Clave para los 3 usuarios de prueba: Educa2026!)
echo.
echo   1. DIRECTIVO / UTP:  directivo@sanandres.cl
echo      Ve: Liderazgo UTP/PME + Gestion Normativa/Dictamenes + su colegio
echo.
echo   2. PROFESORA:        profe@sanandres.cl
echo      Ve: Capacitaciones CPA (Syscol y STEM/ABP) + edita Ciencias 8A
echo.
echo   3. ESTUDIANTE:       alumno@sanandres.cl
echo      Ve: SOLO su clase de Ciencias 8A (Cambio Climatico), sin poder editar
echo ============================================================================
echo.
pause
exit /b 0

:NO_PHP
echo [ERROR] No se encontro php.exe en C:\laragon\bin\php\
pause
exit /b 1

:PHP_ERROR
echo.
echo [ERROR] Revisa que Laragon (Apache y MySQL) este encendido.
pause
exit /b 1
