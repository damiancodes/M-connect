@echo off
echo 🛑 Stopping SweetMummy Platform...

echo 🔄 Stopping containers...
docker-compose down

echo ✅ SweetMummy Platform has been stopped!
echo.
echo 📋 To start again, run: start.bat
pause 