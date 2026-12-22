@echo off
cd /d "%~dp0"
echo Starting MR RACER local server...
echo Open http://127.0.0.1:8765/index.html in your browser.
py -m http.server 8765 --bind 127.0.0.1
