# My Donations Feature Documentation

## Overview
This document explains the "My Donations" feature implementation in KindKart, which allows users to view all items they have donated. Additionally, it covers the enhanced user registration process that now collects phone number and location information.

**Version**: 2.0  
**Date**: October 16, 2025  
**Author**: GitHub Copilot

---

## Table of Contents
1. [Feature Summary](#feature-summary)
2. [User Model Changes](#user-model-changes)
3. [Item Model Changes](#item-model-changes)
4. [New API Endpoints](#new-api-endpoints)
5. [Database Schema Updates](#database-schema-updates)
6. [How It Works](#how-it-works)
7. [Frontend Integration Guide](#frontend-integration-guide)
8. [Sample API Requests & Responses](#sample-api-requests--responses)
9. [Testing Guide](#testing-guide)

---

## Feature Summary

### What's New?

#### 1. Enhanced User Registration
Users must now provide additional information during registration:
- ✅ **Phone Number** - Required for contact purposes
- ✅ **Location** - Required to show where donations are located

#### 2. My Donations Page
Each logged-in user can now:
- ✅ View all items they have donated
- ✅ See donation count
- ✅ Track their contribution to the community

#### 3. User-Item Relationship
- Each item is now linked to the user who donated it
- Items store the donor's `userId` to enable tracking
- Supports future features like edit/delete own donations

---

## User Model Changes

### Previous Structure (v1.0)
```java
- id (Long)
- name (String)
- email (String) 
- password (String)
```

### New Structure (v2.0)
```java
- id (Long)
- name (String)
- email (String)
- password (String)
- phoneNumber (String) ⭐ NEW - Required
- location (String) ⭐ NEW - Required
```

### Database Table: `users`

| Column Name    | Type         | Constraints        | Description                    |
|----------------|--------------|-------------------|--------------------------------|
| `id`           | BIGINT       | PRIMARY KEY, AUTO | Unique user identifier         |
| `name`         | VARCHAR(255) | NOT NULL          | User's full name               |
| `email`        | VARCHAR(255) | NOT NULL, UNIQUE  | Login email (must be unique)   |
| `password`     | VARCHAR(255) | NOT NULL          | Password (plain text for dev)  |
| **`phone_number`** | **VARCHAR(255)** | **NOT NULL** | **User's contact phone** ⭐    |
| **`location`**     | **VARCHAR(255)** | **NOT NULL** | **User's physical location** ⭐ |

---

## Item Model Changes

### New Field Added

#### `userId` (Long)
- **Purpose**: Links the item to the user who donated it
- **Type**: Long (references user.id)
- **Required**: Yes
- **Database Column**: `user_id`

### Updated Item Structure
```java
- id (Long)
- name (String)
- category (String)
- condition (String)
- donorName (String)
- description (String)
- phoneNumber (String)
- email (String)
- location (String)
- userId (Long) ⭐ NEW - Required
```

### Why This Change?
1. **Track Ownership**: Know who donated each item
2. **My Donations**: Query items by userId
3. **Future Features**: Enable editing/deleting own donations
4. **Analytics**: Track user contribution statistics

---

## New API Endpoints

### 1. Enhanced User Registration
**Endpoint**: `POST /api/users/register`

**What Changed**: Now requires `phoneNumber` and `location` in the request body.

**Request Body**:
```json
{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "phoneNumber": "555-1234",
    "location": "Downtown Toronto"
}
```

**Response** (201 Created):
```json
{
    "message": "User registered successfully",
    "user": {
        "id": 1,
        "name": "John Doe",
        "email": "john@example.com",
        "password": "password123",
        "phoneNumber": "555-1234",
        "location": "Downtown Toronto"
    }
}
```

---

### 2. Get User's Donations (My Donations)
**Endpoint**: `GET /api/items/user/{userId}` ⭐ NEW

**Description**: Retrieves all items donated by a specific user.

**Parameters**:
- `userId` (path parameter) - The ID of the user

**Example Request**:
```
GET /api/items/user/1
```

**Response** (200 OK):
```json
{
    "userId": 1,
    "totalDonations": 2,
    "items": [
        {
            "id": 1,
            "name": "Winter Jacket",
            "category": "Clothing",
            "condition": "Good",
            "donorName": "John Doe",
            "description": "Warm winter jacket, perfect for cold weather. Size L.",
            "phoneNumber": "555-1234",
            "email": "john@example.com",
            "location": "Downtown Toronto",
            "userId": 1
        },
        {
            "id": 4,
            "name": "Children Books",
            "category": "Books",
            "condition": "Good",
            "donorName": "John Doe",
            "description": "Collection of 10 children books for ages 5-8.",
            "phoneNumber": "555-1234",
            "email": "john@example.com",
            "location": "Downtown Toronto",
            "userId": 1
        }
    ]
}
```

**Use Case**: 
- Display "My Donations" page for logged-in users
- Show donation statistics
- Enable donation management

---

### 3. Enhanced Add Item
**Endpoint**: `POST /api/items`

**What Changed**: Now requires `userId` in the request body to link item to donor.

**Request Body**:
```json
{
    "name": "Winter Jacket",
    "category": "Clothing",
    "condition": "Good",
    "donorName": "John Doe",
    "description": "Warm winter jacket, perfect for cold weather. Size L.",
    "phoneNumber": "555-1234",
    "email": "john@example.com",
    "location": "Downtown Toronto",
    "userId": 1
}
```

**Response** (201 Created):
```json
{
    "message": "Item added successfully",
    "item": {
        "id": 6,
        "name": "Winter Jacket",
        "category": "Clothing",
        "condition": "Good",
        "donorName": "John Doe",
        "description": "Warm winter jacket, perfect for cold weather. Size L.",
        "phoneNumber": "555-1234",
        "email": "john@example.com",
        "location": "Downtown Toronto",
        "userId": 1
    }
}
```

---

## Database Schema Updates

### Migration Required

When you restart the application, Hibernate will automatically add the new columns:

#### Users Table
```sql
ALTER TABLE users ADD COLUMN phone_number VARCHAR(255) NOT NULL;
ALTER TABLE users ADD COLUMN location VARCHAR(255) NOT NULL;
```

#### Items Table
```sql
ALTER TABLE items ADD COLUMN user_id BIGINT NOT NULL;
```

### Manual Migration Script
If you need to manually update existing tables, use this:

```sql
-- Update users table
ALTER TABLE users 
ADD COLUMN phone_number VARCHAR(255) NOT NULL DEFAULT '000-0000',
ADD COLUMN location VARCHAR(255) NOT NULL DEFAULT 'Not Specified';

-- Update items table
ALTER TABLE items 
ADD COLUMN user_id BIGINT NOT NULL DEFAULT 1;

-- Remove defaults after updating existing data
ALTER TABLE users 
ALTER COLUMN phone_number DROP DEFAULT,
ALTER COLUMN location DROP DEFAULT;

ALTER TABLE items 
ALTER COLUMN user_id DROP DEFAULT;
```

---

## How It Works

### User Registration Flow

```
┌─────────────────────────────────────────────────────────────┐
│  1. User fills registration form                            │
│     - Name                                                   │
│     - Email                                                  │
│     - Password                                               │
│     - Phone Number ⭐ NEW                                    │
│     - Location ⭐ NEW                                        │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  2. Frontend sends POST /api/users/register                 │
│     with all user data                                       │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Backend validates:                                       │
│     - Email not already registered                           │
│     - All required fields present                            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  4. User saved to database with ID                          │
│     Return user object with ID to frontend                   │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  5. Frontend stores user data (including ID) in session      │
│     or local storage for future requests                     │
└─────────────────────────────────────────────────────────────┘
```

### Login Flow

```
┌─────────────────────────────────────────────────────────────┐
│  1. User enters email and password                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  2. Frontend sends POST /api/users/login                    │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Backend validates credentials                            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Returns complete user object including:                  │
│     - id, name, email                                        │
│     - phoneNumber, location ⭐ NEW                           │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  5. Frontend stores user data for session                    │
│     Now has userId for "My Donations" feature                │
└─────────────────────────────────────────────────────────────┘
```

### Donate Item Flow

```
┌─────────────────────────────────────────────────────────────┐
│  1. Logged-in user fills donation form                       │
│     (Frontend auto-fills from user profile:)                 │
│     - donorName = user.name                                  │
│     - email = user.email                                     │
│     - phoneNumber = user.phoneNumber                         │
│     - location = user.location                               │
│     - userId = user.id ⭐ KEY                                │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  2. Frontend sends POST /api/items with userId               │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Backend saves item with userId link                      │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Item now linked to user for "My Donations"               │
└─────────────────────────────────────────────────────────────┘
```

### View My Donations Flow

```
┌─────────────────────────────────────────────────────────────┐
│  1. User navigates to "My Donations" page                    │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  2. Frontend sends GET /api/items/user/{userId}             │
│     using userId from session                                │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  3. Backend queries items WHERE user_id = {userId}          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  4. Returns list of user's donations with count              │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────────┐
│  5. Frontend displays:                                       │
│     - Total donation count                                   │
│     - List of all donated items                              │
│     - Item details for each donation                         │
└─────────────────────────────────────────────────────────────┘
```

---

## Frontend Integration Guide

### 1. Update Registration Form

**Add new fields to the registration form:**

```html
<!-- Example HTML structure -->
<form id="registerForm">
    <input type="text" name="name" placeholder="Full Name" required>
    <input type="email" name="email" placeholder="Email" required>
    <input type="password" name="password" placeholder="Password" required>
    
    <!-- NEW FIELDS -->
    <input type="tel" name="phoneNumber" placeholder="Phone Number" required>
    <input type="text" name="location" placeholder="Location (e.g., Downtown Toronto)" required>
    
    <button type="submit">Register</button>
</form>
```

**JavaScript to handle registration:**

```javascript
async function registerUser(formData) {
    const response = await fetch('http://localhost:8080/api/users/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            phoneNumber: formData.phoneNumber,  // NEW
            location: formData.location          // NEW
        })
    });
    
    const data = await response.json();
    
    if (response.ok) {
        // Store user data including ID
        localStorage.setItem('user', JSON.stringify(data.user));
        console.log('Registration successful:', data);
    } else {
        console.error('Registration failed:', data.error);
    }
}
```

---

### 2. Update Login Handler

**After successful login, store complete user data:**

```javascript
async function loginUser(email, password) {
    const response = await fetch('http://localhost:8080/api/users/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (response.ok) {
        // Store complete user object with ID, phoneNumber, location
        localStorage.setItem('user', JSON.stringify(data.user));
        console.log('Login successful:', data.user);
        
        // Redirect to dashboard or home
        window.location.href = '/dashboard.html';
    } else {
        console.error('Login failed:', data.error);
    }
}
```

---

### 3. Update Donate Item Form

**Auto-fill contact information from logged-in user:**

```javascript
async function submitDonation(itemData) {
    // Get logged-in user data
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        alert('Please login to donate items');
        return;
    }
    
    const response = await fetch('http://localhost:8080/api/items', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            name: itemData.name,
            category: itemData.category,
            condition: itemData.condition,
            description: itemData.description,
            // Auto-fill from user profile
            donorName: user.name,
            email: user.email,
            phoneNumber: user.phoneNumber,
            location: user.location,
            userId: user.id  // CRITICAL - Links item to user
        })
    });
    
    const data = await response.json();
    
    if (response.ok) {
        console.log('Item donated successfully:', data);
        alert('Thank you for your donation!');
    } else {
        console.error('Donation failed:', data.error);
    }
}
```

---

### 4. Create "My Donations" Page

**HTML Structure:**

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Donations - KindKart</title>
</head>
<body>
    <h1>My Donations</h1>
    <div id="donationStats">
        <p>Total Donations: <span id="totalCount">0</span></p>
    </div>
    
    <div id="donationsList">
        <!-- Donations will be loaded here -->
    </div>
    
    <script src="myDonations.js"></script>
</body>
</html>
```

**JavaScript (myDonations.js):**

```javascript
async function loadMyDonations() {
    // Get logged-in user
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        alert('Please login to view your donations');
        window.location.href = '/login.html';
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/items/user/${user.id}`);
        const data = await response.json();
        
        if (response.ok) {
            // Update donation count
            document.getElementById('totalCount').textContent = data.totalDonations;
            
            // Display items
            displayDonations(data.items);
        } else {
            console.error('Failed to load donations:', data.error);
        }
    } catch (error) {
        console.error('Error fetching donations:', error);
    }
}

function displayDonations(items) {
    const container = document.getElementById('donationsList');
    
    if (items.length === 0) {
        container.innerHTML = '<p>You haven\'t donated any items yet.</p>';
        return;
    }
    
    container.innerHTML = items.map(item => `
        <div class="donation-card">
            <h3>${item.name}</h3>
            <p><strong>Category:</strong> ${item.category}</p>
            <p><strong>Condition:</strong> ${item.condition}</p>
            <p><strong>Description:</strong> ${item.description}</p>
            <p><strong>Location:</strong> ${item.location}</p>
            <p><strong>Donated on:</strong> ${new Date().toLocaleDateString()}</p>
        </div>
    `).join('');
}

// Load donations when page loads
window.addEventListener('DOMContentLoaded', loadMyDonations);
```

---

### 5. Update Navigation Menu

**Add "My Donations" link for logged-in users:**

```javascript
function updateNavigation() {
    const user = JSON.parse(localStorage.getItem('user'));
    const nav = document.getElementById('mainNav');
    
    if (user) {
        nav.innerHTML = `
            <a href="/dashboard.html">Home</a>
            <a href="/donate.html">Donate Item</a>
            <a href="/myDonations.html">My Donations</a>  <!-- NEW -->
            <a href="#" onclick="logout()">Logout (${user.name})</a>
        `;
    } else {
        nav.innerHTML = `
            <a href="/index.html">Home</a>
            <a href="/login.html">Login</a>
            <a href="/register.html">Register</a>
        `;
    }
}

function logout() {
    localStorage.removeItem('user');
    window.location.href = '/index.html';
}

// Update nav on page load
window.addEventListener('DOMContentLoaded', updateNavigation);
```

---

## Sample API Requests & Responses

### Scenario 1: New User Registration

**Request:**
```http
POST /api/users/register HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
    "name": "Sarah Johnson",
    "email": "sarah@example.com",
    "password": "securepass123",
    "phoneNumber": "555-9999",
    "location": "Etobicoke"
}
```

**Response:**
```http
HTTP/1.1 201 Created
Content-Type: application/json

{
    "message": "User registered successfully",
    "user": {
        "id": 4,
        "name": "Sarah Johnson",
        "email": "sarah@example.com",
        "password": "securepass123",
        "phoneNumber": "555-9999",
        "location": "Etobicoke"
    }
}
```

---

### Scenario 2: User Login

**Request:**
```http
POST /api/users/login HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
    "email": "sarah@example.com",
    "password": "securepass123"
}
```

**Response:**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
    "message": "Login successful",
    "user": {
        "id": 4,
        "name": "Sarah Johnson",
        "email": "sarah@example.com",
        "password": "securepass123",
        "phoneNumber": "555-9999",
        "location": "Etobicoke"
    }
}
```

---

### Scenario 3: User Donates an Item

**Request:**
```http
POST /api/items HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
    "name": "Gaming Console",
    "category": "Electronics",
    "condition": "Good",
    "donorName": "Sarah Johnson",
    "description": "PlayStation 4 with 2 controllers",
    "phoneNumber": "555-9999",
    "email": "sarah@example.com",
    "location": "Etobicoke",
    "userId": 4
}
```

**Response:**
```http
HTTP/1.1 201 Created
Content-Type: application/json

{
    "message": "Item added successfully",
    "item": {
        "id": 6,
        "name": "Gaming Console",
        "category": "Electronics",
        "condition": "Good",
        "donorName": "Sarah Johnson",
        "description": "PlayStation 4 with 2 controllers",
        "phoneNumber": "555-9999",
        "email": "sarah@example.com",
        "location": "Etobicoke",
        "userId": 4
    }
}
```

---

### Scenario 4: View My Donations

**Request:**
```http
GET /api/items/user/4 HTTP/1.1
Host: localhost:8080
```

**Response:**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
    "userId": 4,
    "totalDonations": 1,
    "items": [
        {
            "id": 6,
            "name": "Gaming Console",
            "category": "Electronics",
            "condition": "Good",
            "donorName": "Sarah Johnson",
            "description": "PlayStation 4 with 2 controllers",
            "phoneNumber": "555-9999",
            "email": "sarah@example.com",
            "location": "Etobicoke",
            "userId": 4
        }
    ]
}
```

---

### Scenario 5: User with Multiple Donations

**Request:**
```http
GET /api/items/user/1 HTTP/1.1
Host: localhost:8080
```

**Response:**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
    "userId": 1,
    "totalDonations": 2,
    "items": [
        {
            "id": 1,
            "name": "Winter Jacket",
            "category": "Clothing",
            "condition": "Good",
            "donorName": "John Doe",
            "description": "Warm winter jacket, perfect for cold weather. Size L.",
            "phoneNumber": "555-1234",
            "email": "john@example.com",
            "location": "Downtown Toronto",
            "userId": 1
        },
        {
            "id": 4,
            "name": "Children Books",
            "category": "Books",
            "condition": "Good",
            "donorName": "John Doe",
            "description": "Collection of 10 children books for ages 5-8.",
            "phoneNumber": "555-1234",
            "email": "john@example.com",
            "location": "Downtown Toronto",
            "userId": 1
        }
    ]
}
```

---

## Testing Guide

### Manual Testing Checklist

#### User Registration Tests
- [ ] Register with all required fields (name, email, password, phoneNumber, location)
- [ ] Try registering with missing phoneNumber - should fail
- [ ] Try registering with missing location - should fail
- [ ] Try registering with duplicate email - should fail
- [ ] Verify user data saved with phoneNumber and location

#### Login Tests
- [ ] Login with valid credentials
- [ ] Verify response includes phoneNumber and location
- [ ] Store userId from login response

#### Donate Item Tests
- [ ] Donate item with valid userId
- [ ] Verify item saved with userId
- [ ] Try donating without userId - should fail

#### My Donations Tests
- [ ] View donations for user with items
- [ ] Verify totalDonations count is correct
- [ ] Verify all items belong to the user
- [ ] View donations for user with no items
- [ ] Verify empty array and count of 0

### Using Postman

Import the updated Postman collection or create these requests:

#### 1. Register User
```
POST http://localhost:8080/api/users/register
Body (JSON):
{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "phoneNumber": "555-0000",
    "location": "Test City"
}
```

#### 2. Login
```
POST http://localhost:8080/api/users/login
Body (JSON):
{
    "email": "test@example.com",
    "password": "test123"
}

Save the returned user.id for next steps
```

#### 3. Donate Item
```
POST http://localhost:8080/api/items
Body (JSON):
{
    "name": "Test Item",
    "category": "Electronics",
    "condition": "Good",
    "donorName": "Test User",
    "description": "A test item",
    "phoneNumber": "555-0000",
    "email": "test@example.com",
    "location": "Test City",
    "userId": 1  // Use ID from login response
}
```

#### 4. Get My Donations
```
GET http://localhost:8080/api/items/user/1
(Replace 1 with the actual userId)
```

---

## Database Cleanup for Testing

If you need to reset the database for fresh testing:

```sql
-- Drop and recreate tables
USE kindkart_db;

DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS users;

-- Restart your Spring Boot application
-- Hibernate will recreate the tables with the new schema
```

Then use the sample data from `schema.sql` or create new test data.

---

## Future Enhancements

### Possible Features to Add:

1. **Edit Own Donations**
   - Add `PUT /api/items/{itemId}` endpoint
   - Verify userId matches before allowing edit

2. **Delete Own Donations**
   - Add `DELETE /api/items/{itemId}` endpoint
   - Verify userId matches before allowing delete

3. **Donation Statistics**
   - Total items donated
   - Most donated category
   - Donation timeline/history

4. **Notifications**
   - Email notification when someone inquires about your donation
   - SMS notifications via Twilio

5. **Search My Donations**
   - Filter by category
   - Filter by condition
   - Search by keyword

6. **Donation Status**
   - Add status field: "Available", "Pending", "Claimed"
   - Track when item was claimed

---

## Troubleshooting

### Issue: "Field 'phone_number' doesn't have a default value"

**Solution**: Drop the users table and let Hibernate recreate it:
```sql
DROP TABLE IF EXISTS users;
-- Restart application
```

### Issue: "Field 'user_id' doesn't have a default value"

**Solution**: Drop the items table and let Hibernate recreate it:
```sql
DROP TABLE IF EXISTS items;
-- Restart application
```

### Issue: My Donations returns empty array but I have donations

**Check**:
1. Verify items were created with the correct userId
2. Check database: `SELECT * FROM items WHERE user_id = 1;`
3. Ensure userId in request matches userId in items

### Issue: Cannot register - missing phoneNumber/location

**Check**:
1. Verify frontend is sending all required fields
2. Check browser console for errors
3. Verify Content-Type header is set to application/json

---

## Summary

### Key Changes Made:

1. ✅ **User Model**: Added `phoneNumber` and `location` fields
2. ✅ **Item Model**: Added `userId` field to link items to donors
3. ✅ **ItemRepository**: Added `findByUserId()` method
4. ✅ **ItemService**: Added `getItemsByUserId()` method
5. ✅ **ItemController**: Added `GET /api/items/user/{userId}` endpoint
6. ✅ **Database Schema**: Updated users and items tables
7. ✅ **Sample Data**: Updated with new fields

### Benefits:

- 📊 Users can track their donations
- 👤 Better user profiles with contact info
- 🔗 Items linked to donors for accountability
- 🚀 Foundation for future features (edit, delete, analytics)
- 💡 Enhanced user experience

---

**Questions or Issues?**  
Check the troubleshooting section or review the code comments in the updated files.

**Last Updated**: October 16, 2025  
**Version**: 2.0
