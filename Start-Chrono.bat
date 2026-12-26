@echo off
cd /d "%~dp0"
echo Starting CHRONO Galactic Tactical Chronometer on http://localhost:5080 ...
dotnet run --project Chrono.Host --no-build
pause
