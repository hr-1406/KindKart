# User Profile & Edit Features Documentation

## Overview
This document explains the implementation of user profile management and donation editing features in KindKart. Users can now view and edit their profile information ("About Me" section) and manage their donations (edit/delete).

**Version**: 3.0  
**Date**: October 16, 2025  
**Author**: GitHub Copilot

---

## Table of Contents
1. [Feature Summary](#feature-summary)
2. [New API Endpoints](#new-api-endpoints)
3. [User Profile Features](#user-profile-features)
4. [Donation Management Features](#donation-management-features)
5. [API Request & Response Examples](#api-request--response-examples)
6. [Frontend Implementation Guide](#frontend-implementation-guide)
7. [Security Considerations](#security-considerations)
8. [Testing Guide](#testing-guide)

---

## Feature Summary

### What's New in Version 3.0?

#### 1. User Profile Management ("About Me")
- ✅ **Get User Info** - View complete user profile
- ✅ **Edit Profile** - Update name, phone number, and location
- ✅ Users can maintain their personal information

#### 2. Donation Management
- ✅ **View Specific Donation** - Get details of a single donated item
- ✅ **Edit Donation** - Update item information
- ✅ **Delete Donation** - Remove items from the system
- ✅ **Ownership Verification** - Users can only edit/delete their own items

---

## New API Endpoints

### User Endpoints

#### 1. Get User Profile
```
GET /api/users/{userId}
```
**Purpose**: Retrieve user information for "About Me" page  
**Authentication**: Should verify user is requesting their own info (in production)

---

#### 2. Update User Profile
```
PUT /api/users/{userId}
```
**Purpose**: Edit user profile information  
**Allowed Updates**: name, phoneNumber, location  
**Not Allowed**: email, password (require separate endpoints for security)

---

### Item Endpoints

#### 3. Get Single Item
```
GET /api/items/{itemId}
```
**Purpose**: View details of a specific item

---

#### 4. Update Item
```
PUT /api/items/{itemId}
```
**Purpose**: Edit donation information  
**Security**: Validates user owns the item before allowing update

---

#### 5. Delete Item
```
DELETE /api/items/{itemId}?userId={userId}
```
**Purpose**: Remove a donation from the system  
**Security**: Validates user owns the item before allowing deletion

---

## User Profile Features

### Get User Profile

**Endpoint**: `GET /api/users/{userId}`

**Use Case**: Display user's "About Me" profile page

**Request Example**:
```http
GET /api/users/1 HTTP/1.1
Host: localhost:8080
```

**Response (200 OK)**:
```json
{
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

**Response (404 Not Found)**:
```json
{
    "error": "User not found"
}
```

---

### Update User Profile

**Endpoint**: `PUT /api/users/{userId}`

**Use Case**: Edit user profile on "Edit Profile" page

**Request Example**:
```http
PUT /api/users/1 HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
    "name": "John Updated Doe",
    "phoneNumber": "555-9999",
    "location": "North York"
}
```

**Notes**:
- Can update one, two, or all three fields
- Email and password cannot be changed through this endpoint
- Only sends fields that need to be updated

**Response (200 OK)**:
```json
{
    "message": "User updated successfully",
    "user": {
        "id": 1,
        "name": "John Updated Doe",
        "email": "john@example.com",
        "password": "password123",
        "phoneNumber": "555-9999",
        "location": "North York"
    }
}
```

**Response (400 Bad Request)**:
```json
{
    "error": "User not found"
}
```

---

## Donation Management Features

### Get Single Item

**Endpoint**: `GET /api/items/{itemId}`

**Use Case**: View details of a specific donation before editing

**Request Example**:
```http
GET /api/items/1 HTTP/1.1
Host: localhost:8080
```

**Response (200 OK)**:
```json
{
    "item": {
        "id": 1,
        "name": "Winter Jacket",
        "category": "Clothing",
        "condition": "Good",
        "donorName": "John Doe",
        "description": "Warm winter jacket, size L",
        "phoneNumber": "555-1234",
        "email": "john@example.com",
        "location": "Downtown Toronto",
        "userId": 1
    }
}
```

**Response (404 Not Found)**:
```json
{
    "error": "Item not found"
}
```

---

### Update Item

**Endpoint**: `PUT /api/items/{itemId}`

**Use Case**: Edit donation information on "Edit Donation" page

**Security**: 
- Validates `userId` in request body matches the item's `userId`
- Prevents users from editing other people's donations

**Request Example**:
```http
PUT /api/items/1 HTTP/1.1
Host: localhost:8080
Content-Type: application/json

{
    "name": "Winter Jacket - Updated",
    "category": "Clothing",
    "condition": "Excellent",
    "donorName": "John Doe",
    "description": "Warm winter jacket, size L. Newly cleaned!",
    "phoneNumber": "555-1234",
    "email": "john@example.com",
    "location": "Downtown Toronto",
    "userId": 1
}
```

**Important**: Must include `userId` for ownership verification!

**Response (200 OK)**:
```json
{
    "message": "Item updated successfully",
    "item": {
        "id": 1,
        "name": "Winter Jacket - Updated",
        "category": "Clothing",
        "condition": "Excellent",
        "donorName": "John Doe",
        "description": "Warm winter jacket, size L. Newly cleaned!",
        "phoneNumber": "555-1234",
        "email": "john@example.com",
        "location": "Downtown Toronto",
        "userId": 1
    }
}
```

**Response (400 Bad Request - Wrong Owner)**:
```json
{
    "error": "You can only update your own donations"
}
```

**Response (404 Not Found)**:
```json
{
    "error": "Item not found"
}
```

---

### Delete Item

**Endpoint**: `DELETE /api/items/{itemId}?userId={userId}`

**Use Case**: Remove a donation from the system

**Security**:
- Requires `userId` as query parameter
- Validates user owns the item before deletion

**Request Example**:
```http
DELETE /api/items/1?userId=1 HTTP/1.1
Host: localhost:8080
```

**Response (200 OK)**:
```json
{
    "message": "Item deleted successfully"
}
```

**Response (400 Bad Request - Wrong Owner)**:
```json
{
    "error": "You can only delete your own donations"
}
```

**Response (404 Not Found)**:
```json
{
    "error": "Item not found"
}
```

---

## API Request & Response Examples

### Complete User Flow Examples

#### Scenario 1: User Views Their Profile

```javascript
// Frontend JavaScript
const userId = 1; // From logged-in user session

fetch(`http://localhost:8080/api/users/${userId}`)
    .then(response => response.json())
    .then(data => {
        console.log('User Profile:', data.user);
        // Display in "About Me" section
        document.getElementById('userName').textContent = data.user.name;
        document.getElementById('userEmail').textContent = data.user.email;
        document.getElementById('userPhone').textContent = data.user.phoneNumber;
        document.getElementById('userLocation').textContent = data.user.location;
    })
    .catch(error => console.error('Error:', error));
```

---

#### Scenario 2: User Edits Their Profile

```javascript
// Frontend JavaScript
async function updateProfile(userId, updates) {
    const response = await fetch(`http://localhost:8080/api/users/${userId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates)
    });
    
    const data = await response.json();
    
    if (response.ok) {
        console.log('Profile updated:', data.user);
        // Update local storage
        const user = JSON.parse(localStorage.getItem('user'));
        user.name = data.user.name;
        user.phoneNumber = data.user.phoneNumber;
        user.location = data.user.location;
        localStorage.setItem('user', JSON.stringify(user));
        
        alert('Profile updated successfully!');
    } else {
        alert('Error: ' + data.error);
    }
}

// Usage
updateProfile(1, {
    name: "John Updated",
    phoneNumber: "555-9999",
    location: "North York"
});
```

---

#### Scenario 3: User Edits Their Donation

```javascript
// Frontend JavaScript
async function editDonation(itemId, updatedItem) {
    const response = await fetch(`http://localhost:8080/api/items/${itemId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedItem)
    });
    
    const data = await response.json();
    
    if (response.ok) {
        console.log('Item updated:', data.item);
        alert('Donation updated successfully!');
        // Refresh the donations list
        loadMyDonations();
    } else {
        alert('Error: ' + data.error);
    }
}

// Usage
const user = JSON.parse(localStorage.getItem('user'));

editDonation(1, {
    name: "Winter Jacket - Updated",
    category: "Clothing",
    condition: "Excellent",
    donorName: user.name,
    description: "Newly cleaned winter jacket",
    phoneNumber: user.phoneNumber,
    email: user.email,
    location: user.location,
    userId: user.id  // CRITICAL for ownership verification
});
```

---

#### Scenario 4: User Deletes Their Donation

```javascript
// Frontend JavaScript
async function deleteDonation(itemId, userId) {
    if (!confirm('Are you sure you want to delete this donation?')) {
        return;
    }
    
    const response = await fetch(`http://localhost:8080/api/items/${itemId}?userId=${userId}`, {
        method: 'DELETE'
    });
    
    const data = await response.json();
    
    if (response.ok) {
        alert('Donation deleted successfully!');
        // Refresh the donations list
        loadMyDonations();
    } else {
        alert('Error: ' + data.error);
    }
}

// Usage
const user = JSON.parse(localStorage.getItem('user'));
deleteDonation(1, user.id);
```

---

## Frontend Implementation Guide

### 1. Create "About Me" Profile Page

**HTML Structure** (`profile.html`):
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Profile - KindKart</title>
    <style>
        .profile-card {
            max-width: 600px;
            margin: 20px auto;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 8px;
        }
        .profile-field {
            margin: 15px 0;
        }
        .profile-field label {
            font-weight: bold;
            display: block;
            margin-bottom: 5px;
        }
        .edit-btn {
            background-color: #4CAF50;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="profile-card">
        <h1>About Me</h1>
        
        <div class="profile-field">
            <label>Name:</label>
            <span id="profileName">Loading...</span>
        </div>
        
        <div class="profile-field">
            <label>Email:</label>
            <span id="profileEmail">Loading...</span>
        </div>
        
        <div class="profile-field">
            <label>Phone Number:</label>
            <span id="profilePhone">Loading...</span>
        </div>
        
        <div class="profile-field">
            <label>Location:</label>
            <span id="profileLocation">Loading...</span>
        </div>
        
        <button class="edit-btn" onclick="showEditForm()">Edit Profile</button>
    </div>
    
    <script src="profile.js"></script>
</body>
</html>
```

**JavaScript** (`profile.js`):
```javascript
// Load user profile on page load
async function loadProfile() {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        alert('Please login first');
        window.location.href = '/login.html';
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/users/${user.id}`);
        const data = await response.json();
        
        if (response.ok) {
            displayProfile(data.user);
        } else {
            alert('Error loading profile: ' + data.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to load profile');
    }
}

function displayProfile(user) {
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileEmail').textContent = user.email;
    document.getElementById('profilePhone').textContent = user.phoneNumber;
    document.getElementById('profileLocation').textContent = user.location;
}

function showEditForm() {
    window.location.href = '/editProfile.html';
}

// Load profile when page loads
window.addEventListener('DOMContentLoaded', loadProfile);
```

---

### 2. Create "Edit Profile" Page

**HTML Structure** (`editProfile.html`):
```html
<!DOCTYPE html>
<html>
<head>
    <title>Edit Profile - KindKart</title>
    <style>
        .edit-form {
            max-width: 600px;
            margin: 20px auto;
            padding: 20px;
        }
        .form-group {
            margin: 15px 0;
        }
        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
        }
        .form-group input {
            width: 100%;
            padding: 8px;
            box-sizing: border-box;
        }
        .btn {
            padding: 10px 20px;
            margin: 5px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        .save-btn {
            background-color: #4CAF50;
            color: white;
        }
        .cancel-btn {
            background-color: #f44336;
            color: white;
        }
    </style>
</head>
<body>
    <div class="edit-form">
        <h1>Edit Profile</h1>
        
        <form id="editProfileForm">
            <div class="form-group">
                <label>Name:</label>
                <input type="text" id="editName" required>
            </div>
            
            <div class="form-group">
                <label>Email:</label>
                <input type="email" id="editEmail" disabled>
                <small>Email cannot be changed</small>
            </div>
            
            <div class="form-group">
                <label>Phone Number:</label>
                <input type="tel" id="editPhone" required>
            </div>
            
            <div class="form-group">
                <label>Location:</label>
                <input type="text" id="editLocation" required>
            </div>
            
            <button type="submit" class="btn save-btn">Save Changes</button>
            <button type="button" class="btn cancel-btn" onclick="cancelEdit()">Cancel</button>
        </form>
    </div>
    
    <script src="editProfile.js"></script>
</body>
</html>
```

**JavaScript** (`editProfile.js`):
```javascript
// Load current profile data into form
async function loadCurrentProfile() {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        alert('Please login first');
        window.location.href = '/login.html';
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/users/${user.id}`);
        const data = await response.json();
        
        if (response.ok) {
            document.getElementById('editName').value = data.user.name;
            document.getElementById('editEmail').value = data.user.email;
            document.getElementById('editPhone').value = data.user.phoneNumber;
            document.getElementById('editLocation').value = data.user.location;
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

// Handle form submission
document.getElementById('editProfileForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const user = JSON.parse(localStorage.getItem('user'));
    
    const updates = {
        name: document.getElementById('editName').value,
        phoneNumber: document.getElementById('editPhone').value,
        location: document.getElementById('editLocation').value
    };
    
    try {
        const response = await fetch(`http://localhost:8080/api/users/${user.id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Update local storage
            user.name = data.user.name;
            user.phoneNumber = data.user.phoneNumber;
            user.location = data.user.location;
            localStorage.setItem('user', JSON.stringify(user));
            
            alert('Profile updated successfully!');
            window.location.href = '/profile.html';
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to update profile');
    }
});

function cancelEdit() {
    if (confirm('Discard changes?')) {
        window.location.href = '/profile.html';
    }
}

// Load profile data when page loads
window.addEventListener('DOMContentLoaded', loadCurrentProfile);
```

---

### 3. Enhanced "My Donations" Page with Edit/Delete

**HTML Structure** (`myDonations.html`):
```html
<!DOCTYPE html>
<html>
<head>
    <title>My Donations - KindKart</title>
    <style>
        .donation-card {
            border: 1px solid #ddd;
            padding: 15px;
            margin: 10px 0;
            border-radius: 8px;
        }
        .donation-actions {
            margin-top: 10px;
        }
        .btn {
            padding: 8px 15px;
            margin: 5px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        .edit-btn {
            background-color: #2196F3;
            color: white;
        }
        .delete-btn {
            background-color: #f44336;
            color: white;
        }
    </style>
</head>
<body>
    <h1>My Donations</h1>
    <p>Total Donations: <span id="totalCount">0</span></p>
    
    <div id="donationsList">
        <!-- Donations will be loaded here -->
    </div>
    
    <script src="myDonations.js"></script>
</body>
</html>
```

**JavaScript** (`myDonations.js`):
```javascript
async function loadMyDonations() {
    const user = JSON.parse(localStorage.getItem('user'));
    
    if (!user) {
        alert('Please login first');
        window.location.href = '/login.html';
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/items/user/${user.id}`);
        const data = await response.json();
        
        if (response.ok) {
            document.getElementById('totalCount').textContent = data.totalDonations;
            displayDonations(data.items, user.id);
        }
    } catch (error) {
        console.error('Error:', error);
    }
}

function displayDonations(items, userId) {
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
            
            <div class="donation-actions">
                <button class="btn edit-btn" onclick="editDonation(${item.id})">Edit</button>
                <button class="btn delete-btn" onclick="deleteDonation(${item.id}, ${userId})">Delete</button>
            </div>
        </div>
    `).join('');
}

function editDonation(itemId) {
    // Redirect to edit page with item ID
    window.location.href = `/editDonation.html?itemId=${itemId}`;
}

async function deleteDonation(itemId, userId) {
    if (!confirm('Are you sure you want to delete this donation?')) {
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/items/${itemId}?userId=${userId}`, {
            method: 'DELETE'
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert('Donation deleted successfully!');
            loadMyDonations(); // Refresh the list
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to delete donation');
    }
}

window.addEventListener('DOMContentLoaded', loadMyDonations);
```

---

### 4. Create "Edit Donation" Page

**HTML Structure** (`editDonation.html`):
```html
<!DOCTYPE html>
<html>
<head>
    <title>Edit Donation - KindKart</title>
</head>
<body>
    <h1>Edit Donation</h1>
    
    <form id="editDonationForm">
        <div>
            <label>Item Name:</label>
            <input type="text" id="itemName" required>
        </div>
        
        <div>
            <label>Category:</label>
            <select id="itemCategory" required>
                <option value="Clothing">Clothing</option>
                <option value="Electronics">Electronics</option>
                <option value="Furniture">Furniture</option>
                <option value="Books">Books</option>
                <option value="Appliances">Appliances</option>
                <option value="Other">Other</option>
            </select>
        </div>
        
        <div>
            <label>Condition:</label>
            <select id="itemCondition" required>
                <option value="Excellent">Excellent</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
            </select>
        </div>
        
        <div>
            <label>Description:</label>
            <textarea id="itemDescription" rows="4"></textarea>
        </div>
        
        <button type="submit">Save Changes</button>
        <button type="button" onclick="cancelEdit()">Cancel</button>
    </form>
    
    <script src="editDonation.js"></script>
</body>
</html>
```

**JavaScript** (`editDonation.js`):
```javascript
let currentItemId = null;

// Get itemId from URL parameter
function getItemIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('itemId');
}

// Load item data into form
async function loadItemData() {
    currentItemId = getItemIdFromUrl();
    
    if (!currentItemId) {
        alert('No item specified');
        window.location.href = '/myDonations.html';
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:8080/api/items/${currentItemId}`);
        const data = await response.json();
        
        if (response.ok) {
            const item = data.item;
            document.getElementById('itemName').value = item.name;
            document.getElementById('itemCategory').value = item.category;
            document.getElementById('itemCondition').value = item.condition;
            document.getElementById('itemDescription').value = item.description || '';
        } else {
            alert('Error loading item: ' + data.error);
            window.location.href = '/myDonations.html';
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to load item');
    }
}

// Handle form submission
document.getElementById('editDonationForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const user = JSON.parse(localStorage.getItem('user'));
    
    const updatedItem = {
        name: document.getElementById('itemName').value,
        category: document.getElementById('itemCategory').value,
        condition: document.getElementById('itemCondition').value,
        description: document.getElementById('itemDescription').value,
        donorName: user.name,
        phoneNumber: user.phoneNumber,
        email: user.email,
        location: user.location,
        userId: user.id  // CRITICAL for ownership verification
    };
    
    try {
        const response = await fetch(`http://localhost:8080/api/items/${currentItemId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedItem)
        });
        
        const data = await response.json();
        
        if (response.ok) {
            alert('Donation updated successfully!');
            window.location.href = '/myDonations.html';
        } else {
            alert('Error: ' + data.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to update donation');
    }
});

function cancelEdit() {
    if (confirm('Discard changes?')) {
        window.location.href = '/myDonations.html';
    }
}

window.addEventListener('DOMContentLoaded', loadItemData);
```

---

## Security Considerations

### 1. Ownership Verification

**Items (Donations)**:
- ✅ Update and delete operations verify `userId` matches
- ✅ Users cannot edit or delete other people's donations
- ✅ Validation happens on the backend (server-side)

**Users (Profile)**:
- ⚠️ Currently no authentication token system
- ⚠️ In production, implement JWT or session-based auth
- ⚠️ Verify user can only edit their own profile

### 2. What's Protected

| Operation | Verification | Protection Level |
|-----------|--------------|------------------|
| View Item | None | ✅ Public |
| View All Items | None | ✅ Public |
| Add Item | None (requires userId) | ⚠️ Basic |
| **Update Item** | **userId match** | **✅ Protected** |
| **Delete Item** | **userId match** | **✅ Protected** |
| View User | None | ⚠️ Should verify self |
| **Update User** | **None** | **⚠️ Should verify self** |

### 3. Production Recommendations

For production deployment, implement:

1. **JWT Authentication**:
```javascript
// Add token to requests
headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
}
```

2. **Backend Token Verification**:
```java
// Verify user from token matches requested user
if (!tokenUserId.equals(requestedUserId)) {
    throw new UnauthorizedException();
}
```

3. **Password Encryption**:
- Use BCrypt for password hashing
- Never store plain text passwords

4. **Email Change Verification**:
- Send verification email to new address
- Confirm before updating

5. **Rate Limiting**:
- Prevent abuse of update/delete endpoints
- Limit requests per user per time period

---

## Testing Guide

### Manual Testing Checklist

#### User Profile Tests
- [ ] Get user profile by ID
- [ ] Get non-existent user (should return error)
- [ ] Update user name
- [ ] Update user phone number
- [ ] Update user location
- [ ] Update multiple fields at once
- [ ] Update non-existent user (should return error)

#### Item Management Tests
- [ ] Get item by ID
- [ ] Get non-existent item (should return error)
- [ ] Update own item (should succeed)
- [ ] Update someone else's item (should fail with ownership error)
- [ ] Update non-existent item (should return error)
- [ ] Delete own item (should succeed)
- [ ] Delete someone else's item (should fail with ownership error)
- [ ] Delete non-existent item (should return error)

### Postman Testing

#### 1. Get User Profile
```
GET http://localhost:8080/api/users/1
```

#### 2. Update User Profile
```
PUT http://localhost:8080/api/users/1
Body (JSON):
{
    "name": "Updated Name",
    "phoneNumber": "555-9999",
    "location": "New Location"
}
```

#### 3. Get Item by ID
```
GET http://localhost:8080/api/items/1
```

#### 4. Update Item (As Owner)
```
PUT http://localhost:8080/api/items/1
Body (JSON):
{
    "name": "Updated Item Name",
    "category": "Clothing",
    "condition": "Excellent",
    "donorName": "John Doe",
    "description": "Updated description",
    "phoneNumber": "555-1234",
    "email": "john@example.com",
    "location": "Downtown Toronto",
    "userId": 1
}
```

#### 5. Update Item (Wrong Owner - Should Fail)
```
PUT http://localhost:8080/api/items/1
Body (JSON):
{
    ...,
    "userId": 2  // Different user - should fail
}

Expected Response:
{
    "error": "You can only update your own donations"
}
```

#### 6. Delete Item
```
DELETE http://localhost:8080/api/items/1?userId=1
```

#### 7. Delete Item (Wrong Owner - Should Fail)
```
DELETE http://localhost:8080/api/items/1?userId=2

Expected Response:
{
    "error": "You can only delete your own donations"
}
```

---

## Complete API Reference

### User Endpoints Summary

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/api/users/register` | Register new user | No |
| POST | `/api/users/login` | User login | No |
| **GET** | **`/api/users/{userId}`** | **Get user profile** | **Yes (prod)** |
| **PUT** | **`/api/users/{userId}`** | **Update user profile** | **Yes (prod)** |

### Item Endpoints Summary

| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/api/items` | Get all items | No |
| POST | `/api/items` | Add new item | Yes |
| GET | `/api/items/user/{userId}` | Get user's donations | Yes |
| **GET** | **`/api/items/{itemId}`** | **Get single item** | **No** |
| **PUT** | **`/api/items/{itemId}`** | **Update item** | **Yes** |
| **DELETE** | **`/api/items/{itemId}`** | **Delete item** | **Yes** |

---

## Summary of Changes

### Backend Changes

#### UserController.java
- ✅ Added `GET /api/users/{userId}` - Get user profile
- ✅ Added `PUT /api/users/{userId}` - Update user profile

#### UserService.java
- ✅ Added `getUserById(Long userId)` method
- ✅ Added `updateUser(Long userId, Map updates)` method

#### ItemController.java
- ✅ Added `GET /api/items/{itemId}` - Get single item
- ✅ Added `PUT /api/items/{itemId}` - Update item
- ✅ Added `DELETE /api/items/{itemId}` - Delete item

#### ItemService.java
- ✅ Added `getItemById(Long itemId)` method
- ✅ Added `updateItem(Long itemId, Item updates)` method with ownership verification
- ✅ Added `deleteItem(Long itemId, Long userId)` method with ownership verification

### Frontend Pages to Create

1. ✅ **profile.html** - View user profile ("About Me")
2. ✅ **editProfile.html** - Edit user profile
3. ✅ **myDonations.html** - Enhanced with Edit/Delete buttons
4. ✅ **editDonation.html** - Edit donation form

### Security Features

- ✅ Ownership verification for item updates
- ✅ Ownership verification for item deletions
- ⚠️ User profile updates (should add auth in production)

---

## Next Steps

### For Development
1. Test all new endpoints with Postman
2. Create frontend pages following the guide
3. Test complete user flows

### For Production
1. Implement JWT authentication
2. Add authorization middleware
3. Encrypt passwords with BCrypt
4. Add email change verification
5. Implement rate limiting
6. Add comprehensive error logging
7. Add input validation and sanitization

---

**Last Updated**: October 16, 2025  
**Version**: 3.0  
**Status**: Ready for testing

🎉 **All features implemented and documented!**
