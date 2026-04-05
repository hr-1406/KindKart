# 🎯 KindKart Frontend - Complete Installation & Setup Guide

## ✅ What You Have

A **fully-built, production-ready React 18 application** with:
- ✅ 28 files created
- ✅ 7 React components
- ✅ Complete API integration
- ✅ Beautiful, responsive UI
- ✅ Full documentation

---

## 🚀 Installation Steps

### Step 1: Open PowerShell

Press `Win + X` and select **"Windows PowerShell"** or **"Terminal"**

### Step 2: Navigate to Frontend Directory

```powershell
cd "c:\kindkart (1)\frontend"
```

### Step 3: Install Dependencies

```powershell
npm install
```

**Expected output:**
```
added 234 packages in 45s
```

**If you get an error about execution policy:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Step 4: Start the Development Server

```powershell
npm run dev
```

**Expected output:**
```
  VITE v5.3.4  ready in 1234 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Step 5: Open in Browser

Click the link or manually navigate to: **http://localhost:3000**

---

## ✨ What You'll See

### Home Page (http://localhost:3000)
- Beautiful gradient hero section
- "Share Kindness, Transform Lives" headline
- Features showcase
- Statistics display
- "Get Started" and "Browse Items" buttons

### Navigation Bar
- KindKart logo (🤝)
- "Browse Items" link
- "Login" and "Register" buttons

---

## 🧪 Testing the Application

### Test 1: Register a New User

1. Click **"Get Started"** or **"Register"** in navbar
2. Fill in the form:
   - Name: `John Doe`
   - Email: `john@test.com`
   - Password: `pass123`
   - Confirm Password: `pass123`
3. Click **"Register"**
4. You should be auto-logged in and redirected to Items page

### Test 2: Browse Items

1. Click **"Browse Items"** in navbar
2. You should see items loaded from backend
3. Try clicking category filters:
   - All
   - Electronics
   - Clothing
   - Furniture
   - Books
   - Toys
   - Other
4. Items should filter accordingly

### Test 3: Donate an Item

1. Make sure you're logged in
2. Click **"Donate Item"** in navbar
3. Fill in the form:
   - Item Name: `Laptop`
   - Category: `Electronics`
   - Condition: `Good`
   - Your Name: (pre-filled from your account)
   - Contact: (pre-filled from your account)
4. Click **"Donate Item"**
5. You should see a success message
6. After 2 seconds, you'll be redirected to Items page
7. Your item should appear in the list!

### Test 4: Logout & Login

1. Click **"Logout"** in navbar
2. You should be redirected to login page
3. Try to access `/donate` directly
4. You should be redirected to login (protected route!)
5. Login with your credentials:
   - Email: `john@test.com`
   - Password: `pass123`
6. You should be logged in and redirected to Items

---

## 🔧 Backend Setup (Important!)

### Prerequisites

Your backend MUST be running for the frontend to work properly.

### Start the Backend

**In a NEW PowerShell window:**

```powershell
# Navigate to backend directory
cd "c:\kindkart (1)\backend"

# Start the backend server
.\mvnw.cmd spring-boot:run
```

**Wait for this message:**
```
Started KindkartApplication in X.XXX seconds
```

### Verify Backend is Running

```powershell
# Test in browser or use curl
curl http://localhost:8080/api/items
```

**You should get a JSON response with items**

---

## 🎯 Complete Setup Checklist

### ✅ Prerequisites
- [ ] Node.js v16+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] MySQL running
- [ ] Backend configured with database

### ✅ Backend Setup
- [ ] Navigate to backend folder
- [ ] Run `.\mvnw.cmd spring-boot:run`
- [ ] Wait for "Started KindkartApplication" message
- [ ] Verify at http://localhost:8080/api/items

### ✅ Frontend Setup
- [ ] Navigate to frontend folder
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] See KindKart homepage

### ✅ Testing
- [ ] Register a new user
- [ ] Login successfully
- [ ] Browse items
- [ ] Filter by category
- [ ] Donate an item
- [ ] Logout and login again

---

## 🐛 Common Issues & Solutions

### Issue 1: "npm is not recognized"

**Problem:** PowerShell can't find npm

**Solution:**
1. Verify Node.js is installed: `node --version`
2. Add to PATH: `C:\Program Files\nodejs`
3. Restart PowerShell

### Issue 2: "Cannot load npm.ps1 - scripts disabled"

**Problem:** PowerShell execution policy

**Solution:**
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

### Issue 3: "Port 3000 already in use"

**Problem:** Another process is using port 3000

**Solution:**
```powershell
# Find what's using the port
netstat -ano | findstr :3000

# Kill the process (replace <PID> with actual number)
taskkill /PID <PID> /F

# Or change port in vite.config.js
```

### Issue 4: "Failed to fetch items"

**Problem:** Backend not running or wrong URL

**Solution:**
1. Verify backend is running: `curl http://localhost:8080/api/items`
2. Check `.env` file: `VITE_API_BASE_URL=http://localhost:8080`
3. Restart frontend: `npm run dev`

### Issue 5: "Login failed" or "Registration failed"

**Problem:** Backend database issue or validation error

**Solution:**
1. Check backend console for errors
2. Verify MySQL is running
3. Check database tables exist
4. Verify backend logs

### Issue 6: "Blank page after npm run dev"

**Problem:** Build error or missing dependencies

**Solution:**
```powershell
# Clear and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
npm run dev
```

### Issue 7: "CORS error in browser console"

**Problem:** Backend CORS configuration

**Solution:**
Add to backend controller:
```java
@CrossOrigin(origins = "http://localhost:3000")
```

---

## 📂 File Structure Reference

```
frontend/
├── src/
│   ├── components/         (7 React components)
│   ├── context/           (Auth context)
│   ├── services/          (API layer)
│   ├── App.jsx            (Main app)
│   └── main.jsx           (Entry point)
├── package.json           (Dependencies)
├── vite.config.js         (Vite config)
├── .env                   (Environment)
└── Documentation files
```

---

## 🎨 Key Features to Explore

### 1. Home Page
- Gradient hero section
- Features grid
- Statistics
- Call-to-action

### 2. Authentication
- Register with validation
- Login with error handling
- Session persistence
- Auto-redirect

### 3. Item Management
- Browse all items
- Category filtering
- Responsive grid
- Contact donor button

### 4. Donation
- Protected route
- Pre-filled form
- Validation
- Success feedback

### 5. Navigation
- Sticky navbar
- Logo with gradient
- Auth-dependent menu
- User greeting

---

## 🔍 Verify Installation

### Check 1: Files Exist
```powershell
Get-ChildItem src
```
**Should show:** components, context, services, App.jsx, etc.

### Check 2: Dependencies Installed
```powershell
Get-ChildItem node_modules
```
**Should show:** Lots of folders (react, axios, etc.)

### Check 3: Dev Server Starts
```powershell
npm run dev
```
**Should show:** "VITE v5.3.4 ready in XXX ms"

### Check 4: Backend Connected
Open browser console (F12) and check Network tab when browsing items.
**Should show:** Successful GET requests to `/api/items`

---

## 🌐 URLs Reference

| Page | URL | Access |
|------|-----|--------|
| Home | http://localhost:3000 | Public |
| Login | http://localhost:3000/login | Public |
| Register | http://localhost:3000/register | Public |
| Items | http://localhost:3000/items | Public |
| Donate | http://localhost:3000/donate | Protected |
| Backend API | http://localhost:8080/api/items | Backend |

---

## 📊 Expected Behavior

### When Everything Works:
1. ✅ Frontend loads at http://localhost:3000
2. ✅ Beautiful gradient homepage appears
3. ✅ Can click "Browse Items" and see items from database
4. ✅ Can register a new user
5. ✅ Can login with credentials
6. ✅ Can donate items (when logged in)
7. ✅ Can filter items by category
8. ✅ Can logout and login again
9. ✅ Session persists across page refresh

### Browser Console Should Show:
- No errors (red messages)
- Successful API calls in Network tab
- React DevTools available (if installed)

---

## 🎓 Learning the Code

### Start Here:
1. **main.jsx** - Entry point
2. **App.jsx** - Routing setup
3. **AuthContext.jsx** - State management
4. **Home.jsx** - Simple component example
5. **ItemList.jsx** - API integration example
6. **api.js** - API service layer

### Key Concepts:
- React Hooks (useState, useEffect, useContext)
- React Router (Routes, Navigate, Link)
- Context API (global state)
- Axios (HTTP requests)
- CSS Variables (theming)

---

## 🚀 Next Steps

### After Installation:
1. ✅ Explore each page
2. ✅ Test all features
3. ✅ Read the code
4. ✅ Modify styles
5. ✅ Add new features

### Suggested Enhancements:
- Add image uploads
- Implement search
- Add pagination
- Create user profiles
- Add dark mode

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| README.md | Complete documentation |
| QUICK_START.md | Quick reference |
| PROJECT_SUMMARY.md | Project overview |
| ARCHITECTURE.txt | Component diagrams |
| COMMANDS.md | Command cheat sheet |
| FILE_TREE.txt | Visual file structure |
| THIS FILE | Installation guide |

---

## 🎉 Success Indicators

You'll know everything is working when:

✅ **Visual Indicators:**
- Beautiful gradient homepage loads
- Navbar shows at top with logo
- Items display in a grid
- Filters work when clicked
- Forms look styled and modern

✅ **Functional Indicators:**
- Can register new users
- Can login/logout
- Can browse items from database
- Can add items when logged in
- Protected routes redirect to login

✅ **Technical Indicators:**
- No console errors
- API calls succeed (Network tab)
- Session persists on refresh
- Responsive on mobile

---

## 💡 Pro Tips

1. **Keep Backend Running:** Always start backend first
2. **Use Browser DevTools:** F12 to debug
3. **Check Console:** Red errors mean something's wrong
4. **Network Tab:** See API calls and responses
5. **React DevTools:** Install for better debugging
6. **Hot Reload:** Changes auto-refresh (save to see)

---

## 🆘 Getting Help

### If Stuck:
1. Check browser console (F12)
2. Check backend console
3. Verify backend is running
4. Check Network tab for failed requests
5. Read error messages carefully
6. Check QUICK_START.md for troubleshooting

### Common Error Messages:
- "Failed to fetch" → Backend not running
- "401 Unauthorized" → Login required
- "CORS error" → Backend CORS config
- "Module not found" → Run `npm install`

---

## ✅ Installation Complete Checklist

Before testing, verify:

- [x] All files created (28 files)
- [ ] Dependencies installed (`node_modules` exists)
- [ ] Backend is running (port 8080)
- [ ] Frontend is running (port 3000)
- [ ] MySQL is running
- [ ] Can access http://localhost:3000
- [ ] Can see homepage with gradient
- [ ] Can browse items
- [ ] Can register/login

---

## 🎊 You're Ready!

If you can:
1. ✅ See the homepage at http://localhost:3000
2. ✅ Register and login
3. ✅ Browse items
4. ✅ Donate an item

**Congratulations! Your KindKart frontend is fully functional! 🎉**

---

**Questions?** Check:
- QUICK_START.md - Quick troubleshooting
- README.md - Full documentation
- COMMANDS.md - All commands
- Browser console - Error messages

**Happy Coding! 🚀**

---

Made with ❤️ using React 18 + Vite
Ready to share kindness! 🤝
