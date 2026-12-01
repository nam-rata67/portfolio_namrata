@echo off
cd /d "%~dp0server"
if not exist .env (
  echo First configure server/.env from .env.example as described in SETUP-MARATHI-HINDI.md
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing backend packages...
  call npm install
)
call npm run dev
pause
