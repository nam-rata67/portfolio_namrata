@echo off
cd /d "%~dp0client"
if not exist node_modules (
  echo Installing frontend packages...
  call npm install
)
call npm run dev
pause
