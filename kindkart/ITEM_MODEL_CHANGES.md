# Item Model Changes Documentation

## Overview
This document outlines the changes made to the `Item` entity model on October 16, 2025, to enhance the KindKart donation system with more detailed item and contact information.

---

## Version History
- **Version 1.0**: Initial implementation with basic item fields
- **Version 2.0** (October 16, 2025): Added detailed description and expanded contact information

---

## Changes Summary

### 1. Added New Field: `description`
**Type**: `String` (TEXT column)  
**Purpose**: Provide detailed information about the donated item  
**Nullable**: Yes (optional field)  
**Database Column**: `description`

**Why this change?**
- Donors can now provide comprehensive details about their items
- Recipients can make better-informed decisions about items they're interested in
- Supports information like size, color, specifications, brand, condition notes, etc.

**Example values:**
- "Warm winter jacket, perfect for cold weather. Size L."
- "Dell laptop with 8GB RAM, works perfectly."
- "Solid wood dining table, seats 4 people."

---

### 2. Replaced `contactInfo` with Three Separate Fields

#### Previous Structure (v1.0):
- **Single field**: `contactInfo` - Combined all contact information in one field

#### New Structure (v2.0):
The single `contactInfo` field has been replaced with three dedicated fields:

##### a. `phoneNumber`
**Type**: `String`  
**Purpose**: Store donor's contact phone number  
**Nullable**: No (required field)  
**Database Column**: `phone_number`

**Why this change?**
- Standardized way to collect phone contact information
- Enables direct phone communication between donors and recipients
- Can be validated and formatted consistently

**Example values:**
- "555-1234"
- "(555) 123-4567"
- "+1-555-123-4567"

##### b. `email`
**Type**: `String`  
**Purpose**: Store donor's contact email address  
**Nullable**: No (required field)  
**Database Column**: `email`

**Why this change?**
- Provides an alternative, digital communication method
- Essential for sending automated notifications
- Enables asynchronous communication
- Better for record-keeping and communication history

**Example values:**
- "john@example.com"
- "jane.smith@email.com"

##### c. `location`
**Type**: `String`  
**Purpose**: Indicate physical location where item is available for pickup  
**Nullable**: No (required field)  
**Database Column**: `location`

**Why this change?**
- Recipients can filter items by proximity
- Helps with logistics and pickup planning
- Enables location-based search functionality in the future
- Provides transparency about item availability

**Example values:**
- "Downtown Toronto"
- "North York"
- "Scarborough"

---

## Updated Item Model Structure

### All Fields (v2.0):

| Field Name    | Type   | Required | Database Column | Description                                    |
|---------------|--------|----------|-----------------|------------------------------------------------|
| `id`          | Long   | Auto     | `id`            | Unique identifier (auto-generated)             |
| `name`        | String | Yes      | `name`          | Name of the item                               |
| `category`    | String | Yes      | `category`      | Item category (e.g., Clothing, Electronics)    |
| `condition`   | String | Yes      | `condition`     | Item condition (Excellent, Good, Fair, Poor)   |
| `donorName`   | String | Yes      | `donor_name`    | Full name of the donor                         |
| **`description`** | **String** | **No** | **`description`** | **Detailed item description (NEW)**        |
| **`phoneNumber`** | **String** | **Yes** | **`phone_number`** | **Donor's phone number (NEW)**           |
| **`email`**       | **String** | **Yes** | **`email`**        | **Donor's email address (NEW)**          |
| **`location`**    | **String** | **Yes** | **`location`**     | **Item pickup location (NEW)**           |

---

## Database Migration

### Schema Changes
When the application restarts, Hibernate will automatically update the database schema:

**Old Schema:**
```sql
CREATE TABLE items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    `condition` VARCHAR(255) NOT NULL,
    donor_name VARCHAR(255) NOT NULL,
    contact_info VARCHAR(255) NOT NULL
);
```

**New Schema:**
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
    location VARCHAR(255) NOT NULL
);
```

### Data Migration Notes
- The `contact_info` column will be dropped
- Existing data will need to be migrated manually if preserving old records
- New fields are required, so existing records may need default values

---

## API Changes

### JSON Request/Response Format

#### Previous Format (v1.0):
```json
{
    "id": 1,
    "name": "Winter Jacket",
    "category": "Clothing",
    "condition": "Good",
    "donorName": "John Doe",
    "contactInfo": "john@example.com"
}
```

#### New Format (v2.0):
```json
{
    "id": 1,
    "name": "Winter Jacket",
    "category": "Clothing",
    "condition": "Good",
    "donorName": "John Doe",
    "description": "Warm winter jacket, perfect for cold weather. Size L.",
    "phoneNumber": "555-1234",
    "email": "john@example.com",
    "location": "Downtown Toronto"
}
```

### Endpoint Impact
All existing item endpoints will now accept and return the new fields:
- `GET /api/items` - Returns all items with new fields
- `GET /api/items/{id}` - Returns single item with new fields
- `POST /api/items` - Requires new fields in request body
- `PUT /api/items/{id}` - Requires new fields in request body
- `DELETE /api/items/{id}` - No change

---

## Frontend Impact

### Required Frontend Changes:

1. **Forms**: Update item creation/edit forms to include:
   - Description field (textarea)
   - Phone number field
   - Email field
   - Location field

2. **Display**: Update item display components to show:
   - Item description
   - Contact phone number
   - Contact email
   - Pickup location

3. **Validation**: Add client-side validation for:
   - Email format
   - Phone number format (optional but recommended)
   - Required field checks

4. **API Calls**: Update request/response handling to include new fields

---

## Code Documentation

All changes have been documented with JavaDoc comments including:
- Class-level documentation explaining the entity's purpose
- Field-level documentation for each property
- `@since 2.0` tags for new fields to track version history
- Detailed constructor and method documentation

---

## Benefits of These Changes

1. **Better User Experience**
   - More detailed item information helps recipients make informed decisions
   - Multiple contact methods provide flexibility

2. **Improved Data Quality**
   - Structured contact information is easier to validate
   - Location data enables future features (filtering, mapping, etc.)

3. **Enhanced Functionality**
   - Description field supports rich item details
   - Separate fields enable better search and filtering capabilities

4. **Professional Standards**
   - Follows database normalization best practices
   - Comprehensive documentation for maintainability

---

## Testing Recommendations

### Unit Tests to Update:
- Item creation tests
- Item update tests
- Validation tests for new required fields

### Integration Tests to Update:
- Item controller endpoint tests
- Database persistence tests

### Manual Testing Checklist:
- [ ] Create new item with all fields
- [ ] Verify description displays correctly (including long text)
- [ ] Test phone number field accepts various formats
- [ ] Verify email field validation
- [ ] Test location field in item listings
- [ ] Update existing item (if any remain after migration)
- [ ] Test CORS functionality with new fields from frontend

---

## Related Files Modified

1. **Model**:
   - `src/main/java/com/backend/kindkart/model/Item.java`

2. **Database**:
   - `src/main/resources/schema.sql` - Updated sample data

3. **Configuration**:
   - `src/main/java/com/backend/kindkart/config/CorsConfig.java` - Ensures frontend can access new fields

---

## Migration Checklist

- [x] Updated Item model with new fields
- [x] Added JavaDoc documentation
- [x] Updated schema.sql with sample data
- [x] Created this documentation file
- [ ] Update frontend forms
- [ ] Update frontend display components
- [ ] Test all API endpoints
- [ ] Update API documentation (Postman collection)
- [ ] Update README if necessary

---

## Questions or Issues?

If you encounter any issues with these changes, please check:
1. Hibernate is set to update schema automatically (`spring.jpa.hibernate.ddl-auto=update`)
2. Database connection is working
3. Frontend is sending all required fields
4. CORS is properly configured

---

**Last Updated**: October 16, 2025  
**Author**: GitHub Copilot  
**Version**: 2.0
