# 🎁 KindKart Frontend

A modern, responsive React application for the KindKart donation platform. Built with React 18, React Router, and Vite.

## ✨ Features

- 🔐 **User Authentication** - Register and login with form validation
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Clean, gradient-based design with smooth animations
- 🔍 **Item Browsing** - Filter items by category with a beautiful card layout
- 🎁 **Donation System** - Easy-to-use form for donating items
- 🛡️ **Protected Routes** - Secure pages that require authentication
- 💾 **Persistent Auth** - User sessions saved in localStorage
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- KindKart Backend running on `http://localhost:8080`

### Installation

1. **Install Dependencies**
   ```powershell
   npm install
   ```

2. **Configure Environment**
   
   The `.env` file is already created with default settings:
   ```
   VITE_API_BASE_URL=http://localhost:8080
   ```
   
   Update if your backend is on a different port.

3. **Start Development Server**
   ```powershell
   npm run dev
   ```

4. **Open in Browser**
   
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Home.jsx        # Landing page
│   ├── Login.jsx       # User login
│   ├── Register.jsx    # User registration
│   ├── ItemList.jsx    # Browse donated items
│   ├── AddItem.jsx     # Donate an item
│   ├── Navbar.jsx      # Navigation bar
│   └── ProtectedRoute.jsx  # Route protection
├── context/
│   └── AuthContext.jsx # Authentication state management
├── services/
│   └── api.js          # API service layer
├── App.jsx             # Main app component with routing
├── main.jsx            # App entry point
└── *.css               # Component styles
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🔌 API Integration

The app connects to these backend endpoints:

### User Endpoints
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user

### Item Endpoints
- `GET /api/items` - Get all items
- `POST /api/items` - Add new item

## 🎨 Pages Overview

### 🏠 Home Page (`/`)
- Hero section with call-to-action
- Features showcase
- Statistics display
- Beautiful gradient design

### 🔐 Authentication (`/login`, `/register`)
- Clean, centered forms
- Real-time validation
- Error handling
- Auto-redirect on success

### 📦 Items Page (`/items`)
- Grid layout of donation items
- Category filtering
- Item details (condition, donor, contact)
- Responsive cards with hover effects

### 🎁 Donate Page (`/donate`)
- Protected route (login required)
- Pre-filled donor info for logged-in users
- Category and condition selection
- Success feedback

## 🎨 Design Features

### Color Scheme
- **Primary:** Purple/Indigo gradient (`#6366f1`)
- **Secondary:** Green (`#10b981`)
- **Accents:** Amber gradient
- **Modern shadows and hover effects**

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🔒 Authentication Flow

1. User registers/logs in
2. User data stored in AuthContext
3. Session persisted in localStorage
4. Protected routes check authentication
5. Logout clears session

## 🛠️ Technologies Used

- **React 18.3** - UI framework
- **React Router 6.26** - Routing
- **Axios 1.7** - HTTP client
- **Vite 5.3** - Build tool
- **CSS3** - Styling with custom properties

## 📝 Environment Variables

```env
VITE_API_BASE_URL=http://localhost:8080
```

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure backend is running on port 8080
- Check CORS settings in backend
- Verify `.env` file configuration

### Port Already in Use
Edit `vite.config.js` to change port:
```js
server: {
  port: 3001  // Change to any available port
}
```

### Build Errors
```powershell
# Clear cache and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## 🚀 Production Build

```powershell
# Build the app
npm run build

# Preview production build locally
npm run preview
```

The build output will be in the `dist/` folder.

## 🌐 Deployment

### Deploy to Netlify/Vercel
1. Build the app: `npm run build`
2. Upload `dist/` folder
3. Set environment variable: `VITE_API_BASE_URL`

### Backend Configuration
Ensure backend CORS allows your frontend domain.

## 📱 Features Breakdown

### ✅ Implemented
- User registration with validation
- User login with error handling
- Browse items with category filters
- Add donation items
- Responsive navbar
- Protected routes
- Session persistence
- Modern, gradient-based UI

### 🔮 Future Enhancements
- Password encryption display
- JWT token authentication
- User profile pages
- Edit/delete donated items
- Image uploads
- Real-time chat with donors
- Search functionality
- Pagination
- Item availability status
- Email notifications

## 📄 License

This project is part of the KindKart platform.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

---

**Made with ❤️ for sharing kindness**
