-- Migration Script: Update Items Table Schema
-- Date: October 16, 2025
-- Purpose: Migrate from contact_info to separate phone_number, email, and location fields
-- Also adds description field

-- IMPORTANT: This will drop the old contact_info column and any data in it will be lost!
-- Backup your data first if you have important records.

USE kindkart_db;

-- Step 1: Drop the old contact_info column
ALTER TABLE items DROP COLUMN contact_info;

-- Step 2: Add new columns (if not already added by Hibernate)
-- Note: Hibernate may have already added these, so we use IF NOT EXISTS pattern

-- Add description column
ALTER TABLE items ADD COLUMN IF NOT EXISTS description TEXT;

-- Add phone_number column
ALTER TABLE items ADD COLUMN IF NOT EXISTS phone_number VARCHAR(255) NOT NULL;

-- Add email column  
ALTER TABLE items ADD COLUMN IF NOT EXISTS email VARCHAR(255) NOT NULL;

-- Add location column
ALTER TABLE items ADD COLUMN IF NOT EXISTS location VARCHAR(255) NOT NULL;

-- Step 3: Verify the new structure
DESCRIBE items;

-- Step 4: Clear old sample data and insert new sample data
DELETE FROM items;

INSERT INTO items (id, name, category, `condition`, donor_name, description, phone_number, email, location) VALUES 
(1, 'Winter Jacket', 'Clothing', 'Good', 'John Doe', 'Warm winter jacket, perfect for cold weather. Size L.', '555-1234', 'john@example.com', 'Downtown Toronto'),
(2, 'Laptop', 'Electronics', 'Excellent', 'Jane Smith', 'Dell laptop with 8GB RAM, works perfectly.', '555-5678', 'jane@example.com', 'North York'),
(3, 'Wooden Table', 'Furniture', 'Fair', 'Alice Johnson', 'Solid wood dining table, seats 4 people.', '555-9012', 'alice@example.com', 'Scarborough'),
(4, 'Children Books', 'Books', 'Good', 'John Doe', 'Collection of 10 children books for ages 5-8.', '555-1234', 'john@example.com', 'Downtown Toronto'),
(5, 'Rice Cooker', 'Appliances', 'Excellent', 'Jane Smith', 'Brand new rice cooker, never used. 5-cup capacity.', '555-5678', 'jane@example.com', 'North York');

-- Verify data
SELECT * FROM items;
