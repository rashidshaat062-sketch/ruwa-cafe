@echo off
title RUWA Cafe Live Server
cd /d "%~dp0"
start "" "http://localhost:8080/cod.html"
start "" "http://localhost:8080/admin.html"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8080
pause
