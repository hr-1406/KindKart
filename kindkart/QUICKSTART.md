# KindKart Backend - Quick Start Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Configure MySQL
Make sure MySQL is running and update credentials in `src/main/resources/application.properties` if needed:
```properties
spring.datasource.username=root
spring.datasource.password=root
```

### Step 2: Run the Application
```powershell
.\mvnw.cmd spring-boot:run
```

### Step 3: Test the APIs
Import `KindKart_Postman_Collection.json` into Postman and test the endpoints!

---

## 📋 Quick Test Commands (using curl)

### 1. Register a User
```powershell
curl -X POST http://localhost:8080/api/users/register `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"John Doe\",\"email\":\"john@test.com\",\"password\":\"pass123\"}'
```

### 2. Login
```powershell
curl -X POST http://localhost:8080/api/users/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"john@test.com\",\"password\":\"pass123\"}'
```

### 3. Add an Item
```powershell
curl -X POST http://localhost:8080/api/items `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"Laptop\",\"category\":\"Electronics\",\"condition\":\"Good\",\"donorName\":\"John Doe\",\"contactInfo\":\"john@test.com\"}'
```

### 4. Get All Items
```powershell
curl http://localhost:8080/api/items
```

---

## 📁 Project Structure Created

```
com.backend.kindkart/
├── controller/
│   ├── UserController.java       ✅ POST /api/users/register
│   │                              ✅ POST /api/users/login
│   └── ItemController.java       ✅ POST /api/items
│                                  ✅ GET /api/items
├── model/
│   ├── User.java                 ✅ id, name, email, password
│   └── Item.java                 ✅ id, name, category, condition, donorName, contactInfo
├── repository/
│   ├── UserRepository.java       ✅ JPA Repository with findByEmail
│   └── ItemRepository.java       ✅ JPA Repository
├── service/
│   ├── UserService.java          ✅ registerUser, login
│   └── ItemService.java          ✅ addItem, getAllItems
└── KindkartApplication.java      ✅ Main application class
```

---

## ✅ What's Working

- ✅ User registration with duplicate email check
- ✅ Basic login (email + password verification)
- ✅ Add donated items
- ✅ Retrieve all items as JSON
- ✅ MySQL database integration
- ✅ Automatic table creation via JPA
- ✅ Sample data loading
- ✅ Clean package structure
- ✅ Error handling with proper HTTP status codes

---

## 🔧 Troubleshooting

**MySQL Connection Failed?**
- Check MySQL is running: `mysql -u root -p`
- Update credentials in `application.properties`

**Port 8080 already in use?**
Add to `application.properties`:
```properties
server.port=8081
```

**Build failed?**
```powershell
.\mvnw.cmd clean install
```

---

## 📚 Additional Resources

- Full documentation: `README_BACKEND.md`
- Postman collection: `KindKart_Postman_Collection.json`
- Database schema: `src/main/resources/schema.sql`

---

## 🎯 Next Steps

Once basic testing is done, consider adding:
- Password encryption (BCrypt)
- JWT authentication
- Input validation (@Valid annotations)
- Custom exception handling
- Pagination for item listings
- Search/filter functionality
- Unit tests
- Swagger/OpenAPI documentation

Happy Coding! 🚀
