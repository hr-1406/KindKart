-- Create database if not exists
-- CREATE DATABASE IF NOT EXISTS kindkart_db;
-- USE kindkart_db;

-- Sample data for users table
-- Note: Tables will be auto-created by Hibernate with ddl-auto=update
-- This file provides sample data only

-- Insert sample users (if tables already exist)
-- Note: Password is stored in plain text for development only
INSERT IGNORE INTO users (id, name, email, password, phone_number, location) VALUES 
(1, 'John Doe', 'john@example.com', 'password123', '555-1234', 'Downtown Toronto'),
(2, 'Jane Smith', 'jane@example.com', 'password123', '555-5678', 'North York'),
(3, 'Alice Johnson', 'alice@example.com', 'password123', '555-9012', 'Scarborough');

-- Insert sample items
INSERT IGNORE INTO items (id, name, category, `condition`, donor_name, description, phone_number, email, location, user_id) VALUES 
(1, 'Winter Jacket', 'Clothing', 'Good', 'John Doe', 'Warm winter jacket, perfect for cold weather. Size L.', '555-1234', 'john@example.com', 'Downtown Toronto', 1),
(2, 'Laptop', 'Electronics', 'Excellent', 'Jane Smith', 'Dell laptop with 8GB RAM, works perfectly.', '555-5678', 'jane@example.com', 'North York', 2),
(3, 'Wooden Table', 'Furniture', 'Fair', 'Alice Johnson', 'Solid wood dining table, seats 4 people.', '555-9012', 'alice@example.com', 'Scarborough', 3),
(4, 'Children Books', 'Books', 'Good', 'John Doe', 'Collection of 10 children books for ages 5-8.', '555-1234', 'john@example.com', 'Downtown Toronto', 1),
(5, 'Rice Cooker', 'Appliances', 'Excellent', 'Jane Smith', 'Brand new rice cooker, never used. 5-cup capacity.', '555-5678', 'jane@example.com', 'North York', 2);
