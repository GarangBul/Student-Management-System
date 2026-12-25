@echo off
cd /d "%~dp0"
echo Starting the student portal...
echo Open http://127.0.0.1:8000 in your browser.
echo Keep this window open while using the portal.
echo.
node server.mjs
echo.
echo The portal has stopped. Press any key to close.
pause > nul
