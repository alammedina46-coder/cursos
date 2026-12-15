@echo off
cd /d "%~dp0"
echo ============================================
echo  Portal de Cursos - Servidor local
echo ============================================
echo  Abriendo http://localhost:8080 en tu navegador.
echo  Cierra esta ventana para detener el servidor.
echo ============================================
echo.

where python >nul 2>&1
if %errorlevel%==0 (
  start "" http://localhost:8080/
  python -m http.server 8080
  exit /b
)

where node >nul 2>&1
if %errorlevel%==0 (
  start "" http://localhost:8080/
  npx --yes serve -l 8080
  exit /b
)

echo No se encontro Python ni Node instalados.
echo Puedes abrir el portal directamente haciendo doble clic en index.html.
pause
