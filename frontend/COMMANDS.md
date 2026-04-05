# 🚀 KindKart Frontend - Command Cheat Sheet

## 📦 Installation Commands

```powershell
# Navigate to frontend directory
cd "c:\kindkart (1)\frontend"

# Install all dependencies
npm install

# Install specific package (if needed)
npm install package-name

# Update all packages
npm update
```

---

## 🏃 Running the Application

```powershell
# Start development server (port 3000)
npm run dev

# Start on custom port
# Edit vite.config.js first, then:
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if configured)
npm run lint
```

---

## 🔧 Troubleshooting Commands

```powershell
# Clear node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install

# Clear Vite cache
Remove-Item -Recurse -Force node_modules/.vite
npm run dev

# Check npm version
npm --version

# Check node version
node --version

# Fix PowerShell execution policy (if needed)
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

---

## 🌐 Backend Commands (for reference)

```powershell
# Navigate to backend directory
cd "c:\kindkart (1)\backend"

# Start backend server
.\mvnw.cmd spring-boot:run

# Build backend
.\mvnw.cmd clean install

# Run on custom port (edit application.properties first)
.\mvnw.cmd spring-boot:run
```

---

## 🐳 MySQL Commands (if needed)

```powershell
# Start MySQL (if installed as service)
net start MySQL80

# Stop MySQL
net stop MySQL80

# Login to MySQL
mysql -u root -p

# Show databases
mysql> SHOW DATABASES;

# Use KindKart database
mysql> USE kindkart;

# Show tables
mysql> SHOW TABLES;

# View users
mysql> SELECT * FROM user;

# View items
mysql> SELECT * FROM item;

# Exit MySQL
mysql> exit;
```

---

## 📂 File Navigation Commands

```powershell
# List files in current directory
Get-ChildItem
# or
ls

# Navigate to directory
cd "folder-name"

# Go up one directory
cd ..

# Print current directory
pwd

# Open in VS Code
code .

# Open specific file in VS Code
code src/App.jsx
```

---

## 🌐 Browser Commands

```powershell
# Open frontend in browser
start http://localhost:3000

# Open backend Swagger (if configured)
start http://localhost:8080/swagger-ui.html

# Test API endpoint
curl http://localhost:8080/api/items
```

---

## 🧪 Testing Commands

```powershell
# Test user registration
curl -X POST http://localhost:8080/api/users/register `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"John Doe\",\"email\":\"john@test.com\",\"password\":\"pass123\"}'

# Test user login
curl -X POST http://localhost:8080/api/users/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"john@test.com\",\"password\":\"pass123\"}'

# Test get all items
curl http://localhost:8080/api/items

# Test add item
curl -X POST http://localhost:8080/api/items `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"Laptop\",\"category\":\"Electronics\",\"condition\":\"Good\",\"donorName\":\"John\",\"contactInfo\":\"john@test.com\"}'
```

---

## 📦 Git Commands (if using version control)

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: KindKart frontend"

# Check status
git status

# View changes
git diff

# Create new branch
git checkout -b feature-name

# Switch branch
git checkout main

# Push to remote
git push origin main
```

---

## 🔍 Debugging Commands

```powershell
# Check if port is in use
netstat -ano | findstr :3000
netstat -ano | findstr :8080

# Kill process on port (if needed)
# First find PID from netstat, then:
taskkill /PID <PID> /F

# Check network connectivity
ping localhost

# Test DNS
nslookup localhost
```

---

## 📊 Package Management

```powershell
# List installed packages
npm list --depth=0

# Check for outdated packages
npm outdated

# Update specific package
npm update react react-dom

# Remove package
npm uninstall package-name

# Install dev dependency
npm install --save-dev package-name

# View package info
npm info react
```

---

## 🏗️ Build Commands

```powershell
# Production build
npm run build

# Analyze build size
npm run build -- --report

# Clean build
Remove-Item -Recurse -Force dist
npm run build

# Serve production build
npm run preview
```

---

## 🎨 Development Workflow

```powershell
# 1. Start backend
cd "c:\kindkart (1)\backend"
.\mvnw.cmd spring-boot:run

# 2. Open new terminal and start frontend
cd "c:\kindkart (1)\frontend"
npm run dev

# 3. Open browser
start http://localhost:3000

# 4. Make changes to code (auto-refresh enabled)

# 5. Check browser console for errors (F12)

# 6. Stop servers (Ctrl+C in each terminal)
```

---

## 🔄 Quick Restart

```powershell
# If something breaks, run this sequence:

# 1. Stop all servers (Ctrl+C)

# 2. Restart backend
cd "c:\kindkart (1)\backend"
.\mvnw.cmd spring-boot:run

# 3. Restart frontend
cd "c:\kindkart (1)\frontend"
npm run dev
```

---

## 📝 Useful VS Code Commands

```powershell
# Format document (in VS Code)
Alt + Shift + F

# Multi-cursor
Alt + Click

# Find in files
Ctrl + Shift + F

# Go to file
Ctrl + P

# Command palette
Ctrl + Shift + P

# Toggle terminal
Ctrl + `

# Split editor
Ctrl + \
```

---

## 🐛 Common Fixes

```powershell
# Fix: "npm not recognized"
# Add to PATH: C:\Program Files\nodejs

# Fix: "Port already in use"
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Fix: "Module not found"
npm install

# Fix: "CORS error"
# Check backend @CrossOrigin annotation

# Fix: "Cannot connect to backend"
# Verify backend is running on port 8080
curl http://localhost:8080/api/items

# Fix: "React hooks error"
# Ensure only one React version:
npm list react
```

---

## 📖 Documentation Commands

```powershell
# Read documentation
Get-Content README.md
# or
cat README.md

# Search in files
Get-ChildItem -Recurse | Select-String "searchTerm"

# Count lines of code
Get-ChildItem -Recurse -Include *.jsx,*.js,*.css | Get-Content | Measure-Object -Line
```

---

## 🎯 Quick Start (Copy-Paste Ready)

```powershell
# Complete setup in one go:

cd "c:\kindkart (1)\frontend"
npm install
npm run dev

# In new terminal:
cd "c:\kindkart (1)\backend"
.\mvnw.cmd spring-boot:run

# Open browser:
start http://localhost:3000
```

---

## 🚀 Production Deployment

```powershell
# Build optimized version
npm run build

# Output will be in: dist/

# Deploy to server (example with simple HTTP server)
npm install -g serve
serve -s dist -l 3000

# Or upload dist/ folder to:
# - Netlify
# - Vercel
# - GitHub Pages
# - AWS S3
# - Any static hosting
```

---

## 🔑 Environment Variables

```powershell
# View current .env
Get-Content .env

# Edit .env
notepad .env

# Example .env content:
VITE_API_BASE_URL=http://localhost:8080
```

---

## 📦 Dependency Info

```powershell
# View installed React version
npm list react

# View all dependencies
npm list

# View dependency tree
npm list --all

# Check for security issues
npm audit

# Fix security issues
npm audit fix
```

---

## 🎉 Success Checklist Commands

```powershell
# Verify everything is working:

# 1. Check Node & npm
node --version  # Should be v16+
npm --version   # Should be v8+

# 2. Verify files exist
Get-ChildItem src

# 3. Check dependencies installed
Get-ChildItem node_modules

# 4. Test dev server
npm run dev

# 5. Test backend connection
curl http://localhost:8080/api/items

# 6. Open in browser
start http://localhost:3000
```

---

## 💡 Pro Tips

```powershell
# Create alias for quick start (add to PowerShell profile)
function Start-KindKart {
    cd "c:\kindkart (1)\frontend"
    npm run dev
}

# Use it:
Start-KindKart

# Open multiple terminals at once
wt -d "c:\kindkart (1)\frontend" ; split-pane -d "c:\kindkart (1)\backend"
```

---

**Quick Reference:** Keep this file open while developing! 📌
