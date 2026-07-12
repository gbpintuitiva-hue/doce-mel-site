@echo off
REM Script de Deploy Vercel - Doce Mel

echo.
echo ============================================
echo 🚀 VERCEL DEPLOY - DOCE MEL SITE
echo ============================================
echo.

REM Verificar se Vercel está instalado
where vercel >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Vercel CLI não encontrado. Instalando...
    npm install -g vercel
)

REM Ir para pasta do projeto
cd doce-mel-site

echo.
echo 📦 Iniciando deploy...
echo.

REM Deploy para produção
vercel --prod --confirm

echo.
echo ✅ Deploy concluído!
echo.

pause
