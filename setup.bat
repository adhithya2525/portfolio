@echo off
echo Setting up directory structure...

mkdir app 2>nul
move layout.tsx app\layout.tsx
move page.tsx app\page.tsx
move globals.css app\globals.css

echo Directory structure created successfully!
echo.
echo Now run: npm run dev
pause
