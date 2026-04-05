# KindKart Frontend Documentation

## 📋 Table of Contents
- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Components](#components)
- [Routing](#routing)
- [State Management](#state-management)
- [API Integration](#api-integration)
- [Styling & Theme](#styling--theme)
- [Setup & Installation](#setup--installation)
- [Available Scripts](#available-scripts)

---

## 🎯 Overview

KindKart is a modern donation platform that connects people who want to give with those who need. The frontend is built with React 18 and features a stunning dark royal blue theme with smooth animations and glassmorphism effects.

**Key Highlights:**
- ✨ Modern, responsive UI with dark theme
- 🎨 Glassmorphism design with backdrop-blur effects
- 🚀 Smooth animations throughout the app
- 🔐 Authentication with protected routes
- 📱 Mobile-friendly responsive design
- 🎭 User profile management
- 📦 Full donation CRUD operations

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI framework with hooks |
| **React Router** | 6.26.0 | Client-side routing |
| **Axios** | 1.7.2 | HTTP client for API calls |
| **Vite** | 5.3.4 | Build tool with HMR |

### Development Dependencies:
- `@vitejs/plugin-react` - React plugin for Vite
- `@types/react` & `@types/react-dom` - TypeScript definitions
- `eslint` - Code linting

---

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Home.jsx/css             # Landing page
│   │   ├── Navbar.jsx/css           # Navigation bar
│   │   ├── Login.jsx/css            # Login form
│   │   ├── Register.jsx/css         # Registration form
│   │   ├── ItemList.jsx/css         # Browse donations
│   │   ├── AddItem.jsx/css          # Create donation
│   │   ├── MyDonations.jsx/css      # User's donations
│   │   ├── Profile.jsx/css          # User profile view
│   │   ├── EditProfile.jsx/css      # Edit profile form
│   │   ├── EditDonation.jsx/css     # Edit donation form
│   │   └── ProtectedRoute.jsx       # Route guard
│   ├── context/         # React Context
│   │   └── AuthContext.jsx          # Authentication state
│   ├── services/        # API layer
│   │   └── api.js                   # Axios API calls
│   ├── App.jsx          # Main app component
│   ├── App.css          # Global app styles
│   ├── index.css        # Global CSS variables & animations
│   └── main.jsx         # App entry point
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```

---

## ✨ Features

### 1. **Authentication System**
- User registration with validation
- Login with JWT token storage
- Persistent authentication (localStorage)
- Protected routes for authenticated users
- Automatic logout functionality

### 2. **Donation Management**
- **Browse Items**: View all available donations with search/filter
- **Create Donation**: Add new items with details (category, condition, description, contact info)
- **My Donations**: View your donation history
- **Edit Donation**: Update donation details (ownership verified)
- **Delete Donation**: Remove donations with confirmation (ownership verified)

### 3. **User Profile Management**
- **View Profile**: Display user information (name, email, phone, location)
- **Edit Profile**: Update profile details (email is read-only)
- **Profile Access**: Click username in navbar to view profile

### 4. **Responsive Design**
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly buttons and inputs
- Collapsible navigation on mobile

---

## 🧩 Components

### Core Components

#### **Home.jsx**
Landing page with hero section, features, and call-to-action.

**Features:**
- Animated hero text with gradient effects
- Feature cards explaining how the platform works
- Dynamic CTA button (changes based on auth state)
- Dark gradient background with floating animations

#### **Navbar.jsx**
Fixed navigation bar with authentication-aware menu.

**Features:**
- Logo with animated icon
- Conditional navigation links (Browse, Donate, My Donations)
- Clickable username redirects to profile
- Logout button with navigation
- Glassmorphism backdrop-blur effect

#### **Login.jsx / Register.jsx**
Authentication forms with validation.

**Features:**
- Real-time form validation
- Error/success message display
- Password visibility toggle
- Redirect after successful auth
- Animated glassmorphism cards

#### **ItemList.jsx**
Browse all available donations.

**Features:**
- Grid layout with donation cards
- Category and condition badges
- Contact information display
- Loading states and error handling
- Smooth card hover animations

#### **AddItem.jsx**
Form to create new donations.

**Features:**
- Multi-field form (name, category, condition, description, contact info)
- Dropdown selects for category and condition
- Form validation
- Success redirect to My Donations
- Animated form inputs

#### **MyDonations.jsx**
View and manage user's donations.

**Features:**
- Statistics cards (total donations, active items, donor name)
- Edit and Delete action buttons
- Ownership verification
- Delete confirmation dialog
- Empty state with CTA button

#### **Profile.jsx**
View user profile information.

**Features:**
- Animated profile avatar with gradient
- Display user details (name, email, phone, location)
- Navigation buttons to Edit Profile and My Donations
- Loading spinner and error handling
- Glassmorphism card design

#### **EditProfile.jsx**
Form to update user profile.

**Features:**
- Pre-filled form with current user data
- Email field disabled (read-only)
- Form validation
- Context update on save
- Cancel with confirmation dialog
- Success message with auto-redirect

#### **EditDonation.jsx**
Form to update donation details.

**Features:**
- Pre-filled form with current item data
- Ownership verification (can only edit own items)
- Full CRUD validation with userId
- Cancel with confirmation dialog
- Success redirect to My Donations

#### **ProtectedRoute.jsx**
Route guard for authenticated-only pages.

**Features:**
- Checks authentication status
- Redirects to login if not authenticated
- Preserves intended destination

---

## 🛣 Routing

### Public Routes
| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Landing page |
| `/login` | Login | User login |
| `/register` | Register | User registration |
| `/items` | ItemList | Browse all donations |

### Protected Routes (Requires Authentication)
| Path | Component | Description |
|------|-----------|-------------|
| `/donate` | AddItem | Create new donation |
| `/my-donations` | MyDonations | View your donations |
| `/profile` | Profile | View your profile |
| `/edit-profile` | EditProfile | Edit your profile |
| `/edit-donation/:id` | EditDonation | Edit specific donation |

---

## 🔄 State Management

### AuthContext
Centralized authentication state using React Context API.

**Provided Values:**
- `user` - Current user object (id, name, email)
- `isAuthenticated` - Boolean authentication status
- `login(userData)` - Set user and store in localStorage
- `logout()` - Clear user and remove from localStorage

**Usage:**
```javascript
import { useAuth } from '../context/AuthContext';

const { user, isAuthenticated, login, logout } = useAuth();
```

**Storage:**
- User data stored in `localStorage` as JSON
- Persists across page refreshes
- Cleared on logout

---

## 🌐 API Integration

### API Service (`services/api.js`)

Centralized Axios instance with base URL configuration.

**Base URL:** `http://localhost:8080`

### Auth API
```javascript
authAPI.register(userData)  // POST /api/auth/register
authAPI.login(credentials)  // POST /api/auth/login
```

### User API
```javascript
userAPI.getUserById(userId)        // GET /api/users/{userId}
userAPI.updateUser(userId, data)   // PUT /api/users/{userId}
```

### Item API
```javascript
itemAPI.getAllItems()                    // GET /api/items
itemAPI.getItemById(itemId)             // GET /api/items/{itemId}
itemAPI.createItem(itemData)            // POST /api/items
itemAPI.updateItem(itemId, data)        // PUT /api/items/{itemId}?userId={userId}
itemAPI.deleteItem(itemId, userId)      // DELETE /api/items/{itemId}?userId={userId}
itemAPI.getUserItems(userId)            // GET /api/items/user/{userId}
```

**Response Format:**
All API functions return:
```javascript
{
  success: boolean,
  data: object | null,
  error: string | null
}
```

---

## 🎨 Styling & Theme

### Color Palette

**Dark Royal Blue Theme:**
```css
--bg-primary: #0a0e1a        /* Main background */
--bg-secondary: #1a1f35      /* Secondary background */
--card-bg: rgba(30, 41, 59, 0.8)  /* Card background */
--royal-blue: #4169e1        /* Primary accent */
--royal-blue-light: #6495ed  /* Light accent */
--text-primary: #ffffff      /* Primary text */
--text-secondary: rgba(255, 255, 255, 0.7)  /* Secondary text */
```

### Design Patterns

#### **Glassmorphism**
```css
background: rgba(30, 41, 59, 0.8);
backdrop-filter: blur(30px);
border: 1px solid rgba(65, 105, 225, 0.2);
```

#### **Gradient Effects**
```css
background: linear-gradient(135deg, #4169e1 0%, #6495ed 100%);
```

#### **Animation System**
- `fadeIn` - Simple opacity fade
- `fadeInUp` - Fade with upward movement
- `slideInRight` - Slide from left with fade
- `scaleIn` - Scale with fade
- `gradient-shift` - Animated gradient position
- `float` - Gentle floating motion
- `spin` - Rotation for loaders

### Responsive Breakpoints
```css
@media (max-width: 768px)  /* Tablet */
@media (max-width: 480px)  /* Mobile */
```

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- KindKart backend running on `http://localhost:8080`

### Installation Steps

1. **Clone the repository**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API Base URL** (if different)
Edit `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:8080';  // Change if needed
```

4. **Start development server**
```bash
npm run dev
```

The app will open at `http://localhost:5173`

---

## 📜 Available Scripts

### Development
```bash
npm run dev          # Start Vite dev server with HMR
```

### Production
```bash
npm run build        # Build for production
npm run preview      # Preview production build locally
```

### Code Quality
```bash
npm run lint         # Run ESLint
```

---

## 🔑 Key Implementation Details

### Authentication Flow
1. User logs in → API returns user data
2. `login()` stores user in AuthContext and localStorage
3. Protected routes check `isAuthenticated`
4. Navbar updates based on auth state
5. Logout clears context and localStorage

### Form Validation
- Required field checks
- Email format validation
- Password confirmation matching
- Real-time error display
- Disabled submit during API calls

### Ownership Verification
**Edit/Delete operations:**
1. Frontend sends `userId` with request
2. Backend verifies ownership
3. Returns error if user doesn't own the item
4. Frontend displays error message

### Loading States
All API calls implement:
- Loading spinner during fetch
- Error message display
- Empty state handling
- Success confirmation

---

## 🎭 Animation Highlights

### Page Load Animations
- Hero section: `fadeInUp` with stagger
- Feature cards: `scaleIn` on scroll
- Navigation: `slideDown` from top

### Interaction Animations
- Buttons: Scale + shadow on hover
- Cards: Lift with glow on hover
- Inputs: Border glow + lift on focus
- Links: Underline expand effect

### Background Effects
- Gradient shift (infinite loop)
- Floating elements
- Glassmorphism blur
- Radial gradient overlays

---

## 🐛 Error Handling

### API Errors
- Network errors caught and displayed
- 401/403 → Redirect to login
- 404 → "Not found" message
- 500 → "Server error" message

### Form Errors
- Validation errors shown inline
- Required field indicators
- Success messages with auto-redirect

### Loading States
- Spinners during data fetch
- Disabled buttons during submission
- Skeleton loaders for content

---

## 📱 Mobile Responsiveness

### Tablet (768px and below)
- Grid layouts become 2 columns
- Reduced font sizes
- Adjusted padding/margins
- Simplified navigation

### Mobile (480px and below)
- Single column layouts
- Larger touch targets
- Bottom-aligned CTAs
- Condensed stat cards

---

## 🔮 Future Enhancements

### Potential Features
- [ ] Image upload for donations
- [ ] Real-time chat between donor and recipient
- [ ] Search and filter functionality
- [ ] Donation categories with icons
- [ ] Email notifications
- [ ] Social sharing
- [ ] Donation statistics dashboard
- [ ] Dark/light theme toggle
- [ ] Accessibility improvements (ARIA labels)
- [ ] Progressive Web App (PWA) support

---

## 📝 Code Conventions

### Naming
- Components: PascalCase (e.g., `MyDonations.jsx`)
- CSS files: Match component name (e.g., `MyDonations.css`)
- Functions: camelCase (e.g., `handleSubmit`)
- Constants: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)

### File Organization
- One component per file
- CSS file alongside component
- Shared utilities in `services/`
- Context providers in `context/`

### Component Structure
```javascript
// 1. Imports
// 2. Component definition
// 3. State declarations
// 4. useEffect hooks
// 5. Event handlers
// 6. Helper functions
// 7. Conditional returns
// 8. Main JSX return
// 9. Export
```

---

## 🙏 Credits

Built with ❤️ using:
- React Team for the amazing framework
- Vite team for blazing fast builds
- KindKart backend API

---

## 📞 Support

For issues or questions:
1. Check the browser console for errors
2. Verify backend is running on port 8080
3. Check network tab for failed API calls
4. Ensure localStorage is not disabled

---

**Last Updated:** October 2025
**Version:** 3.0.0
**Author:** KindKart Team
