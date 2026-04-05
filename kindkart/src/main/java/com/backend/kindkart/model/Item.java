package com.backend.kindkart.model;

import jakarta.persistence.*;

/**
 * Entity class representing a donated item in the KindKart system.
 * 
 * This class models items that donors wish to give away for free to those in need.
 * Each item contains information about the item itself, its condition, and detailed
 * contact information for the donor.
 * 
 * @author KindKart Team
 * @version 2.0
 * @since 2025-10-16
 */
@Entity
@Table(name = "items")
public class Item {
    
    /**
     * Unique identifier for the item.
     * Auto-generated using database identity strategy.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    /**
     * Name of the donated item.
     * Example: "Winter Jacket", "Laptop", "Dining Table"
     */
    @Column(nullable = false)
    private String name;
    
    /**
     * Category classification of the item.
     * Examples: "Clothing", "Electronics", "Furniture", "Books", "Appliances"
     */
    @Column(nullable = false)
    private String category;
    
    /**
     * Current condition of the item.
     * Possible values: "Excellent", "Good", "Fair", "Poor"
     * Note: Column name is escaped with backticks as "condition" is a SQL reserved word.
     */
    @Column(name = "`condition`", nullable = false)
    private String condition;
    
    /**
     * Full name of the person donating the item.
     */
    @Column(nullable = false)
    private String donorName;
    
    /**
     * Detailed description of the item.
     * Should include relevant details like size, color, specifications, or any important notes.
     * Stored as TEXT to accommodate longer descriptions.
     * 
     * @since 2.0
     */
    @Column(columnDefinition = "TEXT")
    private String description;
    
    /**
     * Contact phone number of the donor.
     * Format: Any standard phone number format (e.g., "555-1234", "(555) 123-4567")
     * 
     * @since 2.0
     */
    @Column(nullable = false)
    private String phoneNumber;
    
    /**
     * Contact email address of the donor.
     * Used for digital communication about the item.
     * 
     * @since 2.0
     */
    @Column(nullable = false)
    private String email;
    
    /**
     * Physical location where the item is available for pickup.
     * Should include city, neighborhood, or general area.
     * Example: "Downtown Toronto", "North York", "Scarborough"
     * 
     * @since 2.0
     */
    @Column(nullable = false)
    private String location;
    
    /**
     * The ID of the user who donated this item.
     * Links the item to the donor for "My Donations" functionality.
     * 
     * @since 2.0
     */
    @Column(nullable = false)
    private Long userId;
    
    // Constructors
    
    /**
     * Default no-argument constructor required by JPA.
     */
    public Item() {
    }
    
    /**
     * Parameterized constructor for creating a new Item with all fields.
     * 
     * @param name The name of the item
     * @param category The category classification of the item
     * @param condition The current condition of the item
     * @param donorName The full name of the donor
     * @param description Detailed description of the item
     * @param phoneNumber Contact phone number of the donor
     * @param email Contact email address of the donor
     * @param location Physical location where the item is available
     * @param userId The ID of the user who is donating the item
     * 
     * @since 2.0
     */
    public Item(String name, String category, String condition, String donorName, String description, 
                String phoneNumber, String email, String location, Long userId) {
        this.name = name;
        this.category = category;
        this.condition = condition;
        this.donorName = donorName;
        this.description = description;
        this.phoneNumber = phoneNumber;
        this.email = email;
        this.location = location;
        this.userId = userId;
    }
    
    // Getters and Setters
    
    /**
     * Gets the unique identifier of the item.
     * 
     * @return The item's ID
     */
    public Long getId() {
        return id;
    }
    
    /**
     * Sets the unique identifier of the item.
     * 
     * @param id The item's ID to set
     */
    public void setId(Long id) {
        this.id = id;
    }
    
    /**
     * Gets the name of the item.
     * 
     * @return The item's name
     */
    public String getName() {
        return name;
    }
    
    /**
     * Sets the name of the item.
     * 
     * @param name The item's name to set
     */
    public void setName(String name) {
        this.name = name;
    }
    
    /**
     * Gets the category of the item.
     * 
     * @return The item's category
     */
    public String getCategory() {
        return category;
    }
    
    /**
     * Sets the category of the item.
     * 
     * @param category The item's category to set
     */
    public void setCategory(String category) {
        this.category = category;
    }
    
    /**
     * Gets the condition of the item.
     * 
     * @return The item's condition
     */
    public String getCondition() {
        return condition;
    }
    
    /**
     * Sets the condition of the item.
     * 
     * @param condition The item's condition to set (e.g., "Excellent", "Good", "Fair")
     */
    public void setCondition(String condition) {
        this.condition = condition;
    }
    
    /**
     * Gets the name of the donor.
     * 
     * @return The donor's name
     */
    public String getDonorName() {
        return donorName;
    }
    
    /**
     * Sets the name of the donor.
     * 
     * @param donorName The donor's name to set
     */
    public void setDonorName(String donorName) {
        this.donorName = donorName;
    }
    
    /**
     * Gets the detailed description of the item.
     * 
     * @return The item's description
     * @since 2.0
     */
    public String getDescription() {
        return description;
    }
    
    /**
     * Sets the detailed description of the item.
     * 
     * @param description The item's description to set
     * @since 2.0
     */
    public void setDescription(String description) {
        this.description = description;
    }
    
    /**
     * Gets the contact phone number of the donor.
     * 
     * @return The donor's phone number
     * @since 2.0
     */
    public String getPhoneNumber() {
        return phoneNumber;
    }
    
    /**
     * Sets the contact phone number of the donor.
     * 
     * @param phoneNumber The donor's phone number to set
     * @since 2.0
     */
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    
    /**
     * Gets the contact email address of the donor.
     * 
     * @return The donor's email address
     * @since 2.0
     */
    public String getEmail() {
        return email;
    }
    
    /**
     * Sets the contact email address of the donor.
     * 
     * @param email The donor's email address to set
     * @since 2.0
     */
    public void setEmail(String email) {
        this.email = email;
    }
    
    /**
     * Gets the physical location where the item is available.
     * 
     * @return The item's location
     * @since 2.0
     */
    public String getLocation() {
        return location;
    }
    
    /**
     * Sets the physical location where the item is available.
     * 
     * @param location The item's location to set
     * @since 2.0
     */
    public void setLocation(String location) {
        this.location = location;
    }
    
    /**
     * Gets the ID of the user who donated this item.
     * 
     * @return The donor's user ID
     * @since 2.0
     */
    public Long getUserId() {
        return userId;
    }
    
    /**
     * Sets the ID of the user who donated this item.
     * 
     * @param userId The donor's user ID to set
     * @since 2.0
     */
    public void setUserId(Long userId) {
        this.userId = userId;
    }
}
