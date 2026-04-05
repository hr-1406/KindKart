# KindKart Backend - Setup & Testing Guide

## Overview
KindKart is a simple Spring Boot backend application for managing user registrations and donated items. It uses MySQL as the database and provides REST API endpoints for testing with tools like Postman.

## Tech Stack
- **Spring Boot 3.5.6**
- **Spring Data JPA**
- **MySQL Database**
- **Java 21**
- **Maven**

## Project Structure
```
com.backend.kindkart/
├── controller/
│   ├── UserController.java
│   └── ItemController.java
├── model/
│   ├── User.java
│   └── Item.java
├── repository/
│   ├── UserRepository.java
│   └── ItemRepository.java
├── service/
│   ├── UserService.java
│   └── ItemService.java
└── KindkartApplication.java
```

## Prerequisites
1. **Java 21** installed
2. **MySQL Server** installed and running
3. **Maven** installed (or use the included mvnw wrapper)
4. **Postman** (or any REST client) for testing APIs

## Database Setup

### Option 1: Automatic (Recommended)
The application will automatically create the database `kindkart_db` if it doesn't exist.

### Option 2: Manual
```sql
CREATE DATABASE kindkart_db;
USE kindkart_db;
```

### Default MySQL Configuration
The `application.properties` is configured with:
- **URL**: `jdbc:mysql://localhost:3306/kindkart_db`
- **Username**: `root`
- **Password**: `root`

**Update these credentials** in `src/main/resources/application.properties` if your MySQL setup is different.

## Running the Application

### Using Maven Wrapper (Windows)
```powershell
.\mvnw.cmd spring-boot:run
```

### Using Maven Wrapper (Linux/Mac)
```bash
./mvnw spring-boot:run
```

### Using Installed Maven
```powershell
mvn spring-boot:run
```

The application will start on **http://localhost:8080**

## API Endpoints

### 1. Register a New User
**POST** `/api/users/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
}
```

**Error Response (400):**
```json
{
  "error": "Email already registered"
}
```

### 2. User Login
**POST** `/api/users/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }
}
```

**Error Response (401):**
```json
{
  "error": "Invalid password"
}
```

### 3. Add a Donated Item
**POST** `/api/items`

**Request Body:**
```json
{
  "name": "Winter Jacket",
  "category": "Clothing",
  "condition": "Good",
  "donorName": "John Doe",
  "contactInfo": "john@example.com"
}
```

**Success Response (201):**
```json
{
  "message": "Item added successfully",
  "item": {
    "id": 1,
    "name": "Winter Jacket",
    "category": "Clothing",
    "condition": "Good",
    "donorName": "John Doe",
    "contactInfo": "john@example.com"
  }
}
```

### 4. Get All Donated Items
**GET** `/api/items`

**Success Response (200):**
```json
[
  {
    "id": 1,
    "name": "Winter Jacket",
    "category": "Clothing",
    "condition": "Good",
    "donorName": "John Doe",
    "contactInfo": "john@example.com"
  },
  {
    "id": 2,
    "name": "Laptop",
    "category": "Electronics",
    "condition": "Excellent",
    "donorName": "Jane Smith",
    "contactInfo": "jane@example.com"
  }
]
```

## Testing with Postman

### Setup
1. Open Postman
2. Create a new collection named "KindKart API"
3. Add the four endpoints listed above

### Test Sequence
1. **Register a user** - POST to `/api/users/register`
2. **Login** - POST to `/api/users/login` with the same credentials
3. **Add an item** - POST to `/api/items`
4. **Get all items** - GET to `/api/items`

## Sample Data
The application includes sample data in `schema.sql` which will be loaded on startup:
- 3 sample users
- 5 sample items

## Database Tables

### users
| Column   | Type         | Constraints        |
|----------|--------------|-------------------|
| id       | BIGINT       | PRIMARY KEY, AUTO_INCREMENT |
| name     | VARCHAR(255) | NOT NULL          |
| email    | VARCHAR(255) | NOT NULL, UNIQUE  |
| password | VARCHAR(255) | NOT NULL          |

### items
| Column       | Type         | Constraints        |
|--------------|--------------|-------------------|
| id           | BIGINT       | PRIMARY KEY, AUTO_INCREMENT |
| name         | VARCHAR(255) | NOT NULL          |
| category     | VARCHAR(255) | NOT NULL          |
| condition    | VARCHAR(255) | NOT NULL          |
| donor_name   | VARCHAR(255) | NOT NULL          |
| contact_info | VARCHAR(255) | NOT NULL          |

## Development Notes

### Features Implemented
✅ User registration with email uniqueness check  
✅ Basic login with email/password verification  
✅ Add donated items  
✅ Retrieve all donated items  
✅ Automatic database schema creation  
✅ Sample data insertion  
✅ JSON response format  
✅ Error handling with appropriate HTTP status codes  

### Not Implemented (By Design)
❌ JWT authentication  
❌ Password encryption  
❌ Frontend  
❌ Security configuration  
❌ DTOs or mapping libraries  

These can be added in future iterations as needed.

## Troubleshooting

### MySQL Connection Error
- Verify MySQL is running
- Check username/password in `application.properties`
- Ensure MySQL is listening on port 3306

### Port Already in Use
If port 8080 is already in use, add this to `application.properties`:
```properties
server.port=8081
```

### Sample Data Not Loading
If you encounter issues with schema.sql, you can disable it by setting:
```properties
spring.sql.init.mode=never
```

## Next Steps
- Add password encryption (BCrypt)
- Implement JWT authentication
- Add input validation
- Create DTOs for better separation of concerns
- Add pagination for item listings
- Implement search and filter functionality
- Add unit and integration tests

## License
This is a demo project for educational purposes.
