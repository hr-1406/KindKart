# KindKart Backend - Complete System Summary

## 📋 Table of Contents
1. [System Overview](#system-overview)
2. [Technology Stack](#technology-stack)
3. [Architecture](#architecture)
4. [Database Schema](#database-schema)
5. [API Endpoints](#api-endpoints)
6. [Core Features](#core-features)
7. [Models (Entities)](#models-entities)
8. [Repositories](#repositories)
9. [Services (Business Logic)](#services-business-logic)
10. [Controllers (API Endpoints)](#controllers-api-endpoints)
11. [Configuration](#configuration)
12. [Data Flow](#data-flow)
13. [Security](#security)
14. [Future Enhancements](#future-enhancements)

---

## System Overview

**KindKart** is a donation management platform where users can:
- Register and login
- Donate items for free to those in need
- Browse available donations
- View and manage their own donations
- Edit their profile information

**Purpose**: Connect donors with recipients to facilitate free item donations in the community.

**Current Version**: 3.0  
**Last Updated**: October 17, 2025

---

## Technology Stack

### Backend Framework
- **Spring Boot 3.5.6** - Main application framework
- **Java 21** - Programming language
- **Maven** - Dependency management and build tool

### Database
- **MySQL 8.0.43** - Relational database
- **Hibernate/JPA** - ORM (Object-Relational Mapping)
- **HikariCP** - Database connection pooling

### Key Dependencies
- `spring-boot-starter-web` - RESTful web services
- `spring-boot-starter-data-jpa` - Database integration
- `mysql-connector-j` - MySQL database driver
- `spring-boot-starter-test` - Testing framework

---

## Architecture

### Layered Architecture (MVC Pattern)

```
┌─────────────────────────────────────────┐
│         Frontend (React/HTML/JS)        │
│                                         │
└────────────────┬────────────────────────┘
                 │ HTTP Requests (REST API)
                 │
┌────────────────▼────────────────────────┐
│         CONTROLLER LAYER                │
│  (UserController, ItemController)       │
│  - Handle HTTP requests                 │
│  - Validate input                       │
│  - Return HTTP responses                │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          SERVICE LAYER                  │
│    (UserService, ItemService)           │
│  - Business logic                       │
│  - Data validation                      │
│  - Transaction management               │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│        REPOSITORY LAYER                 │
│  (UserRepository, ItemRepository)       │
│  - Database operations (CRUD)           │
│  - Custom queries                       │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│           DATABASE (MySQL)              │
│      (users table, items table)         │
└─────────────────────────────────────────┘
```

### Component Breakdown

**1. Models (Entities)**
   - Define database table structure
   - User, Item classes

**2. Repositories**
   - Interface for database operations
   - Extends JpaRepository for CRUD operations

**3. Services**
   - Business logic layer
   - Validation, data processing

**4. Controllers**
   - REST API endpoints
   - HTTP request/response handling

**5. Configuration**
   - CORS settings
   - Database connection

---

## Database Schema

### Tables

#### 1. `users` Table
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL
);
```

**Purpose**: Store user account information

**Columns**:
- `id` - Unique identifier (auto-generated)
- `name` - User's full name
- `email` - Login email (unique constraint)
- `password` - User password (plain text in dev, should encrypt in production)
- `phone_number` - Contact phone
- `location` - User's physical location

**Indexes**:
- PRIMARY KEY on `id`
- UNIQUE constraint on `email`

---

#### 2. `items` Table
```sql
CREATE TABLE items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    `condition` VARCHAR(255) NOT NULL,
    donor_name VARCHAR(255) NOT NULL,
    description TEXT,
    phone_number VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    user_id BIGINT NOT NULL
);
```

**Purpose**: Store donated items

**Columns**:
- `id` - Unique identifier (auto-generated)
- `name` - Item name (e.g., "Winter Jacket")
- `category` - Item category (Clothing, Electronics, etc.)
- `condition` - Item condition (Excellent, Good, Fair, Poor)
- `donor_name` - Name of the person donating
- `description` - Detailed description (TEXT field)
- `phone_number` - Donor's contact phone
- `email` - Donor's contact email
- `location` - Where item is available for pickup
- `user_id` - Foreign key linking to users table

**Indexes**:
- PRIMARY KEY on `id`
- Index on `user_id` for fast user donations lookup

**Note**: Currently no formal foreign key constraint, but `user_id` references `users.id`

---

### Entity Relationships

```
┌──────────────────┐
│      users       │
│                  │
│  id (PK)         │
│  name            │
│  email (UNIQUE)  │
│  password        │
│  phone_number    │
│  location        │
└────────┬─────────┘
         │
         │ One-to-Many
         │ (One user can have many items)
         │
         │
┌────────▼─────────┐
│      items       │
│                  │
│  id (PK)         │
│  name            │
│  category        │
│  condition       │
│  donor_name      │
│  description     │
│  phone_number    │
│  email           │
│  location        │
│  user_id (FK)    │◄─── Links to users.id
└──────────────────┘
```

**Relationship**: One User → Many Items

---

## API Endpoints

### Complete API Reference

#### User Management Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| POST | `/api/users/register` | Register new user | User object | Created user |
| POST | `/api/users/login` | User login | {email, password} | User object |
| GET | `/api/users/{userId}` | Get user profile | None | User object |
| PUT | `/api/users/{userId}` | Update user profile | {name, phoneNumber, location} | Updated user |

---

#### Item Management Endpoints

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| GET | `/api/items` | Get all items | None | Array of items |
| POST | `/api/items` | Add new item | Item object | Created item |
| GET | `/api/items/{itemId}` | Get single item | None | Item object |
| PUT | `/api/items/{itemId}` | Update item | Item object | Updated item |
| DELETE | `/api/items/{itemId}?userId={userId}` | Delete item | None | Success message |
| GET | `/api/items/user/{userId}` | Get user's donations | None | {userId, totalDonations, items[]} |

---

## Core Features

### 1. User Registration & Authentication
**What it does**: Allows users to create accounts and login

**Flow**:
1. User submits registration form with: name, email, password, phoneNumber, location
2. Backend checks if email already exists
3. If unique, saves user to database
4. Returns user object with generated ID

**Validation**:
- Email must be unique
- All fields required
- Email format validation (frontend)

---

### 2. Item Donation
**What it does**: Users can donate items for others to claim

**Flow**:
1. Logged-in user fills donation form
2. Frontend auto-fills donor info from user profile
3. Backend saves item with userId link
4. Item appears in public listing and user's donations

**Fields**:
- Item details: name, category, condition, description
- Contact info: automatically from user profile
- Ownership: userId links item to donor

---

### 3. My Donations
**What it does**: Users can view all items they've donated

**Flow**:
1. User navigates to "My Donations" page
2. Frontend requests items by userId
3. Backend queries items WHERE user_id = {userId}
4. Returns list with count

**Benefits**:
- Track contribution to community
- Manage your donations
- Edit/delete your items

---

### 4. User Profile Management
**What it does**: Users can view and edit their profile

**Capabilities**:
- **View**: Display name, email, phone, location
- **Edit**: Update name, phoneNumber, location
- **Protected**: Cannot change email or password (requires separate flow)

---

### 5. Donation Management
**What it does**: Users can edit or delete their donations

**Edit Flow**:
1. User clicks "Edit" on their donation
2. Form pre-filled with current data
3. User updates fields
4. Backend validates ownership
5. Updates item if user owns it

**Delete Flow**:
1. User clicks "Delete" on their donation
2. Confirmation dialog appears
3. Backend validates ownership
4. Deletes item if user owns it

**Security**: Backend verifies userId matches before allowing edit/delete

---

## Models (Entities)

### User.java
**Location**: `src/main/java/com/backend/kindkart/model/User.java`

**Purpose**: Represents a user account

**Fields**:
```java
private Long id;              // Auto-generated
private String name;          // Full name
private String email;         // Login email (unique)
private String password;      // Plain text (should encrypt)
private String phoneNumber;   // Contact phone
private String location;      // User location
```

**JPA Annotations**:
- `@Entity` - Marks as database entity
- `@Table(name = "users")` - Maps to users table
- `@Id` - Primary key
- `@GeneratedValue` - Auto-increment
- `@Column(nullable = false, unique = true)` - Constraints

---

### Item.java
**Location**: `src/main/java/com/backend/kindkart/model/Item.java`

**Purpose**: Represents a donated item

**Fields**:
```java
private Long id;              // Auto-generated
private String name;          // Item name
private String category;      // Category
private String condition;     // Item condition
private String donorName;     // Donor's name
private String description;   // Detailed description (TEXT)
private String phoneNumber;   // Contact phone
private String email;         // Contact email
private String location;      // Pickup location
private Long userId;          // Owner (links to users.id)
```

**Special Annotations**:
- `@Column(name = "\`condition\`")` - Escapes SQL reserved word
- `@Column(columnDefinition = "TEXT")` - Long text field

---

## Repositories

### UserRepository.java
**Location**: `src/main/java/com/backend/kindkart/repository/UserRepository.java`

**Purpose**: Database operations for User entity

**Interface**:
```java
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}
```

**Inherited Methods** (from JpaRepository):
- `save(User)` - Insert or update
- `findById(Long)` - Get by ID
- `findAll()` - Get all users
- `delete(User)` - Delete user
- `existsById(Long)` - Check existence

**Custom Method**:
- `findByEmail(String)` - Find user by email (for login)

---

### ItemRepository.java
**Location**: `src/main/java/com/backend/kindkart/repository/ItemRepository.java`

**Purpose**: Database operations for Item entity

**Interface**:
```java
public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByUserId(Long userId);
}
```

**Inherited Methods** (from JpaRepository):
- `save(Item)` - Insert or update
- `findById(Long)` - Get by ID
- `findAll()` - Get all items
- `delete(Item)` - Delete item

**Custom Method**:
- `findByUserId(Long)` - Get all items by specific user (for "My Donations")

---

## Services (Business Logic)

### UserService.java
**Location**: `src/main/java/com/backend/kindkart/service/UserService.java`

**Purpose**: Business logic for user operations

**Methods**:

#### 1. `registerUser(User user)`
- Checks if email already registered
- Throws exception if duplicate
- Saves new user to database
- Returns saved user with ID

#### 2. `login(String email, String password)`
- Finds user by email
- Validates password matches
- Returns user if authenticated
- Throws exception if invalid

#### 3. `getUserById(Long userId)`
- Retrieves user by ID
- Returns user object
- Throws exception if not found

#### 4. `updateUser(Long userId, Map<String, String> updates)`
- Finds user by ID
- Updates allowed fields: name, phoneNumber, location
- Does NOT update email or password
- Returns updated user

---

### ItemService.java
**Location**: `src/main/java/com/backend/kindkart/service/ItemService.java`

**Purpose**: Business logic for item operations

**Methods**:

#### 1. `addItem(Item item)`
- Saves new item to database
- Returns saved item with ID

#### 2. `getAllItems()`
- Retrieves all items from database
- Returns list of all items

#### 3. `getItemsByUserId(Long userId)`
- Retrieves items donated by specific user
- Returns list of user's items

#### 4. `getItemById(Long itemId)`
- Retrieves single item by ID
- Returns item object
- Throws exception if not found

#### 5. `updateItem(Long itemId, Item itemUpdates)`
- Finds existing item
- **Validates ownership** (userId must match)
- Updates all fields
- Returns updated item
- Throws exception if not owner

#### 6. `deleteItem(Long itemId, Long userId)`
- Finds item by ID
- **Validates ownership** (userId must match)
- Deletes item from database
- Throws exception if not owner

---

## Controllers (API Endpoints)

### UserController.java
**Location**: `src/main/java/com/backend/kindkart/controller/UserController.java`

**Purpose**: Handles HTTP requests for user operations

**Endpoints**:

#### POST `/api/users/register`
```java
@PostMapping("/register")
public ResponseEntity<?> registerUser(@RequestBody User user)
```
- Calls `userService.registerUser()`
- Returns 201 Created with user object
- Returns 400 Bad Request on error

#### POST `/api/users/login`
```java
@PostMapping("/login")
public ResponseEntity<?> login(@RequestBody Map<String, String> credentials)
```
- Extracts email and password
- Calls `userService.login()`
- Returns 200 OK with user object
- Returns 401 Unauthorized on error

#### GET `/api/users/{userId}`
```java
@GetMapping("/{userId}")
public ResponseEntity<?> getUserById(@PathVariable Long userId)
```
- Calls `userService.getUserById()`
- Returns 200 OK with user object
- Returns 404 Not Found on error

#### PUT `/api/users/{userId}`
```java
@PutMapping("/{userId}")
public ResponseEntity<?> updateUser(@PathVariable Long userId, @RequestBody Map<String, String> userUpdates)
```
- Calls `userService.updateUser()`
- Returns 200 OK with updated user
- Returns 400 Bad Request on error

---

### ItemController.java
**Location**: `src/main/java/com/backend/kindkart/controller/ItemController.java`

**Purpose**: Handles HTTP requests for item operations

**Endpoints**:

#### POST `/api/items`
```java
@PostMapping
public ResponseEntity<?> addItem(@RequestBody Item item)
```
- Calls `itemService.addItem()`
- Returns 201 Created with item object
- Returns 400 Bad Request on error

#### GET `/api/items`
```java
@GetMapping
public ResponseEntity<List<Item>> getAllItems()
```
- Calls `itemService.getAllItems()`
- Returns 200 OK with array of items

#### GET `/api/items/user/{userId}`
```java
@GetMapping("/user/{userId}")
public ResponseEntity<?> getItemsByUserId(@PathVariable Long userId)
```
- Calls `itemService.getItemsByUserId()`
- Returns object with: userId, totalDonations, items[]
- Returns 200 OK

#### GET `/api/items/{itemId}`
```java
@GetMapping("/{itemId}")
public ResponseEntity<?> getItemById(@PathVariable Long itemId)
```
- Calls `itemService.getItemById()`
- Returns 200 OK with item object
- Returns 404 Not Found on error

#### PUT `/api/items/{itemId}`
```java
@PutMapping("/{itemId}")
public ResponseEntity<?> updateItem(@PathVariable Long itemId, @RequestBody Item itemUpdates)
```
- Calls `itemService.updateItem()`
- Validates ownership in service layer
- Returns 200 OK with updated item
- Returns 400 Bad Request on error (including wrong owner)

#### DELETE `/api/items/{itemId}?userId={userId}`
```java
@DeleteMapping("/{itemId}")
public ResponseEntity<?> deleteItem(@PathVariable Long itemId, @RequestParam Long userId)
```
- Calls `itemService.deleteItem()`
- Validates ownership in service layer
- Returns 200 OK with success message
- Returns 400 Bad Request on error (including wrong owner)

---

## Configuration

### application.properties
**Location**: `src/main/resources/application.properties`

```properties
# Application Name
spring.application.name=kindkart

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/kindkart_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# Database Initialization
spring.sql.init.mode=never
spring.jpa.defer-datasource-initialization=true
```

**Key Settings**:
- `ddl-auto=update` - Auto-creates/updates tables from entities
- `show-sql=true` - Logs SQL queries to console
- Database created automatically if doesn't exist

---

### CorsConfig.java
**Location**: `src/main/java/com/backend/kindkart/config/CorsConfig.java`

**Purpose**: Enable Cross-Origin Resource Sharing for frontend

**Configuration**:
```java
@Configuration
public class CorsConfig {
    @Bean
    public CorsFilter corsFilter() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOriginPatterns(Arrays.asList("*"));
        config.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
        config.setAllowedHeaders(Arrays.asList("*"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);
        // Apply to all endpoints
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
}
```

**What it does**:
- Allows any origin to access the API
- Allows all HTTP methods
- Allows all headers
- Enables credentials (cookies, auth headers)

**Note**: In production, restrict `allowedOriginPatterns` to specific domains

---

## Data Flow

### Example: User Creates a Donation

```
┌─────────────────────────────────────────────────────────────┐
│  1. Frontend: User fills donation form                      │
│     - name: "Winter Jacket"                                 │
│     - category: "Clothing"                                  │
│     - Auto-filled from user: donorName, email, phone, etc.  │
│     - userId: 1 (from logged-in user)                       │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ POST /api/items
                        │ {name, category, ..., userId: 1}
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  2. ItemController.addItem()                                │
│     - Receives HTTP request                                 │
│     - Extracts Item object from request body                │
│     - Calls itemService.addItem(item)                       │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  3. ItemService.addItem()                                   │
│     - Receives Item object                                  │
│     - No special validation for add                         │
│     - Calls itemRepository.save(item)                       │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  4. ItemRepository.save()                                   │
│     - JPA converts Item object to SQL INSERT                │
│     - Executes: INSERT INTO items (name, category, ...)     │
│     - Database auto-generates ID                            │
│     - Returns saved Item with ID                            │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Returns Item with id=6
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  5. ItemController responds                                 │
│     - Creates success response                              │
│     - {message: "Item added successfully", item: {...}}     │
│     - HTTP 201 Created                                      │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ JSON Response
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  6. Frontend receives response                              │
│     - Displays success message                              │
│     - Item appears in public listing                        │
│     - Item appears in user's "My Donations"                 │
└─────────────────────────────────────────────────────────────┘
```

---

### Example: User Edits Their Donation

```
┌─────────────────────────────────────────────────────────────┐
│  1. User clicks "Edit" on donation #6                       │
│     - Frontend loads item data                              │
│     - User updates description                              │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ PUT /api/items/6
                        │ {all fields + userId: 1}
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  2. ItemController.updateItem(itemId=6, itemUpdates)        │
│     - Receives itemId from URL path                         │
│     - Receives updated Item from body                       │
│     - Calls itemService.updateItem(6, itemUpdates)          │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  3. ItemService.updateItem(6, itemUpdates)                  │
│     - Queries database: findById(6)                         │
│     - Gets existing item                                    │
│     - VALIDATES: existingItem.userId == itemUpdates.userId  │
│     - If match: Updates all fields                          │
│     - If no match: Throws "You can only update your own"    │
│     - Saves updated item                                    │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │ Ownership validated ✓
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  4. ItemRepository.save(updatedItem)                        │
│     - JPA executes: UPDATE items SET ...                    │
│     - Returns updated item                                  │
└───────────────────────┬─────────────────────────────────────┘
                        │
                        │
┌───────────────────────▼─────────────────────────────────────┐
│  5. Success response sent to frontend                       │
│     - {message: "Item updated successfully", item: {...}}   │
│     - Frontend shows success, refreshes data                │
└─────────────────────────────────────────────────────────────┘
```

**Key Point**: Ownership validation happens in **ItemService.updateItem()**, not in controller. This ensures security at business logic layer.

---

## Security

### Current Security Measures

#### 1. Ownership Validation ✅
- **Items**: Users can only edit/delete their own donations
- **Implementation**: Service layer checks `item.userId == requestUserId`
- **Prevents**: Users from modifying others' items

#### 2. Email Uniqueness ✅
- Email must be unique during registration
- Prevents duplicate accounts
- Enforced by database UNIQUE constraint

#### 3. CORS Configuration ✅
- Enables frontend to call API
- Currently allows all origins (development)
- Should be restricted in production

---

### Security Limitations (To Address in Production)

#### ⚠️ 1. No Authentication System
**Current State**: No session or token management
**Issue**: Anyone can call any endpoint if they know the userId
**Solution**: Implement JWT or session-based authentication

#### ⚠️ 2. Plain Text Passwords
**Current State**: Passwords stored as plain text
**Issue**: Security breach exposes all passwords
**Solution**: Use BCrypt password hashing

#### ⚠️ 3. No Authorization Headers
**Current State**: userId passed as parameter
**Issue**: Easy to fake identity
**Solution**: Use JWT tokens with userId embedded

#### ⚠️ 4. No Rate Limiting
**Current State**: Unlimited API calls
**Issue**: Vulnerable to spam/abuse
**Solution**: Implement rate limiting

#### ⚠️ 5. No Input Validation
**Current State**: Basic validation only
**Issue**: SQL injection, XSS possible
**Solution**: Add @Valid annotations, sanitize inputs

---

### Recommended Production Security

```java
// Example: JWT Authentication
@PutMapping("/{itemId}")
public ResponseEntity<?> updateItem(
    @PathVariable Long itemId,
    @RequestBody Item itemUpdates,
    @RequestHeader("Authorization") String token  // Add token
) {
    // Extract userId from JWT token
    Long authenticatedUserId = jwtUtil.getUserIdFromToken(token);
    
    // Verify userId in body matches authenticated user
    if (!authenticatedUserId.equals(itemUpdates.getUserId())) {
        return ResponseEntity.status(403).body("Forbidden");
    }
    
    // Proceed with update...
}
```

---

## Future Enhancements

### Planned Features

#### 1. Authentication & Authorization
- [ ] JWT token-based authentication
- [ ] Session management
- [ ] Role-based access control (admin, user)

#### 2. Enhanced Security
- [ ] BCrypt password encryption
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Two-factor authentication

#### 3. Search & Filtering
- [ ] Search items by keyword
- [ ] Filter by category
- [ ] Filter by location/distance
- [ ] Sort by date posted

#### 4. Messaging System
- [ ] In-app messaging between donor and recipient
- [ ] Notification when someone inquires about item
- [ ] Email notifications

#### 5. Image Upload
- [ ] Upload photos of donated items
- [ ] Multiple images per item
- [ ] Image storage (cloud service)

#### 6. Item Status
- [ ] Status: Available, Pending, Claimed, Completed
- [ ] Track item lifecycle
- [ ] Archive claimed items

#### 7. User Ratings & Reviews
- [ ] Rate users (trustworthiness)
- [ ] Review transactions
- [ ] Reputation system

#### 8. Analytics Dashboard
- [ ] Donation statistics
- [ ] Impact metrics (items donated, people helped)
- [ ] Popular categories

#### 9. Advanced Features
- [ ] Wishlist/Request items
- [ ] Recurring donations
- [ ] Donation campaigns
- [ ] Community groups

---

## Project Structure

```
kindkart/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── backend/
│   │   │           └── kindkart/
│   │   │               ├── KindkartApplication.java      ← Main entry point
│   │   │               ├── config/
│   │   │               │   └── CorsConfig.java           ← CORS configuration
│   │   │               ├── controller/
│   │   │               │   ├── ItemController.java       ← Item API endpoints
│   │   │               │   └── UserController.java       ← User API endpoints
│   │   │               ├── model/
│   │   │               │   ├── Item.java                 ← Item entity
│   │   │               │   └── User.java                 ← User entity
│   │   │               ├── repository/
│   │   │               │   ├── ItemRepository.java       ← Item DB operations
│   │   │               │   └── UserRepository.java       ← User DB operations
│   │   │               └── service/
│   │   │                   ├── ItemService.java          ← Item business logic
│   │   │                   └── UserService.java          ← User business logic
│   │   └── resources/
│   │       ├── application.properties                    ← Configuration
│   │       └── schema.sql                                ← Sample data
│   └── test/
│       └── java/
│           └── com/
│               └── backend/
│                   └── kindkart/
│                       └── KindkartApplicationTests.java ← Tests
├── target/                                               ← Build output
├── pom.xml                                               ← Maven dependencies
├── mvnw                                                  ← Maven wrapper (Linux/Mac)
├── mvnw.cmd                                              ← Maven wrapper (Windows)
│
├── Documentation/
│   ├── APPLICATION_STATUS.md
│   ├── FEATURES_SUMMARY.md
│   ├── HELP.md
│   ├── ITEM_MODEL_CHANGES.md
│   ├── MY_DONATIONS_FEATURE.md
│   ├── QUICKSTART.md
│   ├── README_BACKEND.md
│   ├── USER_PROFILE_AND_EDIT_FEATURES.md
│   └── VERSION_3_QUICK_REFERENCE.md
│
└── Other Files/
    ├── database_migration.sql
    ├── quick_fix_drop_table.sql
    └── KindKart_Postman_Collection.json
```

---

## How to Run

### Prerequisites
1. Java 21 installed
2. MySQL 8.0+ installed and running
3. Maven installed (or use included mvnw)

### Steps

#### 1. Setup Database
```sql
-- Login to MySQL
mysql -u root -p

-- Create database (or let Spring Boot do it)
CREATE DATABASE kindkart_db;
```

#### 2. Configure Database
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

#### 3. Run Application
```bash
# Using Maven wrapper (recommended)
./mvnw spring-boot:run

# Or using installed Maven
mvn spring-boot:run
```

#### 4. Verify Running
- Server starts on: `http://localhost:8080`
- Check console for: "Started KindkartApplication"
- Test endpoint: `http://localhost:8080/api/items`

---

## Testing the API

### Using curl

**Register User**:
```bash
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "email":"test@example.com",
    "password":"test123",
    "phoneNumber":"555-0000",
    "location":"Test City"
  }'
```

**Login**:
```bash
curl -X POST http://localhost:8080/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

**Get All Items**:
```bash
curl http://localhost:8080/api/items
```

**Add Item**:
```bash
curl -X POST http://localhost:8080/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test Item",
    "category":"Electronics",
    "condition":"Good",
    "donorName":"Test User",
    "description":"A test item",
    "phoneNumber":"555-0000",
    "email":"test@example.com",
    "location":"Test City",
    "userId":1
  }'
```

**Get My Donations**:
```bash
curl http://localhost:8080/api/items/user/1
```

**Update Item**:
```bash
curl -X PUT http://localhost:8080/api/items/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Updated Item",
    "category":"Electronics",
    "condition":"Excellent",
    "donorName":"Test User",
    "description":"Updated description",
    "phoneNumber":"555-0000",
    "email":"test@example.com",
    "location":"Test City",
    "userId":1
  }'
```

**Delete Item**:
```bash
curl -X DELETE "http://localhost:8080/api/items/1?userId=1"
```

---

## Common Issues & Solutions

### Issue 1: Port 8080 already in use
**Solution**:
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (Windows)
taskkill /PID <process_id> /F

# Or change port in application.properties
server.port=8081
```

### Issue 2: Database connection failed
**Solution**:
- Verify MySQL is running
- Check username/password in application.properties
- Ensure database exists or `createDatabaseIfNotExist=true` is set

### Issue 3: Table doesn't exist
**Solution**:
- Verify `spring.jpa.hibernate.ddl-auto=update`
- Drop tables and restart to recreate
- Check Hibernate logs for table creation SQL

### Issue 4: CORS errors
**Solution**:
- Verify CorsConfig.java is in config package
- Check frontend is using correct URL
- Clear browser cache

---

## Summary

**KindKart Backend** is a RESTful API built with Spring Boot that manages:
- ✅ User registration and authentication
- ✅ Item donation posting
- ✅ Viewing all available donations
- ✅ Personal donation management (my donations)
- ✅ Profile management (view/edit)
- ✅ Donation editing and deletion with ownership verification

**Architecture**: Layered (Controller → Service → Repository → Database)

**Database**: MySQL with 2 tables (users, items) in One-to-Many relationship

**API**: 10 REST endpoints for complete CRUD operations

**Security**: Basic ownership validation; needs JWT auth for production

**Current Version**: 3.0 (October 17, 2025)

---

## Key Takeaways

1. **Spring Boot** handles all HTTP request routing and dependency injection
2. **JPA/Hibernate** manages database operations (no manual SQL needed)
3. **Layered architecture** separates concerns (API, logic, data)
4. **RESTful design** follows standard HTTP methods
5. **Ownership validation** prevents unauthorized edits
6. **CORS enabled** for frontend integration
7. **Ready for enhancement** with authentication, search, images, etc.

---

**For detailed documentation on specific features, see:**
- `MY_DONATIONS_FEATURE.md` - My Donations implementation
- `USER_PROFILE_AND_EDIT_FEATURES.md` - Profile & edit features
- `ITEM_MODEL_CHANGES.md` - Item model evolution
- `VERSION_3_QUICK_REFERENCE.md` - Quick API reference

---

**Last Updated**: October 17, 2025  
**Version**: 3.0  
**Author**: GitHub Copilot

🎉 **Complete Backend Documentation**
