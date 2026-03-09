@echo off
title Portafolio Generator
cd /d "%~dp0"
start http://localhost:3000
timeout /t 3 >nul
npm run dev