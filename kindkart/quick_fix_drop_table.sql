-- Quick Fix: Drop and Recreate Items Table
-- Date: October 16, 2025
-- WARNING: This will DELETE ALL existing item data!
-- Use this for development/testing only

USE kindkart_db;

-- Drop the existing items table
DROP TABLE IF EXISTS items;

-- The table will be automatically recreated by Hibernate when you restart the application
-- with the correct schema based on the Item.java model

-- After restarting the app, you can run the sample data insert:
-- (Or just restart the app and it will create the table, then manually insert if needed)

INSERT INTO items (name, category, `condition`, donor_name, description, phone_number, email, location) VALUES 
('Winter Jacket', 'Clothing', 'Good', 'John Doe', 'Warm winter jacket, perfect for cold weather. Size L.', '555-1234', 'john@example.com', 'Downtown Toronto'),
('Laptop', 'Electronics', 'Excellent', 'Jane Smith', 'Dell laptop with 8GB RAM, works perfectly.', '555-5678', 'jane@example.com', 'North York'),
('Wooden Table', 'Furniture', 'Fair', 'Alice Johnson', 'Solid wood dining table, seats 4 people.', '555-9012', 'alice@example.com', 'Scarborough'),
('Children Books', 'Books', 'Good', 'John Doe', 'Collection of 10 children books for ages 5-8.', '555-1234', 'john@example.com', 'Downtown Toronto'),
('Rice Cooker', 'Appliances', 'Excellent', 'Jane Smith', 'Brand new rice cooker, never used. 5-cup capacity.', '555-5678', 'jane@example.com', 'North York');
