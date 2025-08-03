@echo off
echo 🚀 Starting SweetMummy Platform...

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not running. Please start Docker first.
    pause
    exit /b 1
)

REM Check if .env file exists
if not exist .env (
    echo 📝 Creating .env file from template...
    copy env.example .env
    echo ⚠️  Please edit .env file with your configuration before continuing.
    echo    You can run: notepad .env
    pause
)

REM Create uploads directory if it doesn't exist
if not exist uploads mkdir uploads

REM Create nginx ssl directory if it doesn't exist
if not exist nginx\ssl mkdir nginx\ssl

echo 🔨 Building and starting containers...
docker-compose up --build -d

echo ⏳ Waiting for services to start...
timeout /t 10 /nobreak >nul

REM Check if services are running
echo 🔍 Checking service status...
docker-compose ps

echo.
echo ✅ SweetMummy Platform is starting up!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:3001
echo 📊 Health Check: http://localhost:3001/health
echo.
echo 📋 Useful commands:
echo    View logs: docker-compose logs -f
echo    Stop services: docker-compose down
echo    Restart services: docker-compose restart
echo    View running containers: docker-compose ps
echo.
echo 🎉 Enjoy using SweetMummy!
pause 