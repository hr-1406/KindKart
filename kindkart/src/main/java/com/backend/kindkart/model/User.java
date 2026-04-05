package com.backend.kindkart.model;

import jakarta.persistence.*;

/**
 * Entity class representing a user in the KindKart system.
 * 
 * Users can register, login, and donate items. Each user has contact
 * information including email, phone number, and location.
 * 
 * @author KindKart Team
 * @version 2.0
 * @since 2025-10-16
 */
@Entity
@Table(name = "users")
public class User {
    
    /**
     * Unique identifier for the user.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    /**
     * Full name of the user.
     */
    @Column(nullable = false)
    private String name;
    
    /**
     * Email address of the user. Must be unique.
     * Used for login and communication.
     */
    @Column(nullable = false, unique = true)
    private String email;
    
    /**
     * Password for user authentication.
     * Note: In production, this should be encrypted.
     */
    @Column(nullable = false)
    private String password;
    
    /**
     * Contact phone number of the user.
     * Required during registration for donation contact purposes.
     * 
     * @since 2.0
     */
    @Column(nullable = false)
    private String phoneNumber;
    
    /**
     * Physical location of the user.
     * Used to show where donated items are located.
     * 
     * @since 2.0
     */
    @Column(nullable = false)
    private String location;
    
    // Constructors
    
    /**
     * Default no-argument constructor required by JPA.
     */
    public User() {
    }
    
    /**
     * Parameterized constructor for creating a new User with all fields.
     * 
     * @param name The full name of the user
     * @param email The email address (must be unique)
     * @param password The password for authentication
     * @param phoneNumber The contact phone number
     * @param location The physical location of the user
     * 
     * @since 2.0
     */
    public User(String name, String email, String password, String phoneNumber, String location) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.phoneNumber = phoneNumber;
        this.location = location;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getPassword() {
        return password;
    }
    
    public void setPassword(String password) {
        this.password = password;
    }
    
    /**
     * Gets the contact phone number of the user.
     * 
     * @return The user's phone number
     * @since 2.0
     */
    public String getPhoneNumber() {
        return phoneNumber;
    }
    
    /**
     * Sets the contact phone number of the user.
     * 
     * @param phoneNumber The user's phone number to set
     * @since 2.0
     */
    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }
    
    /**
     * Gets the physical location of the user.
     * 
     * @return The user's location
     * @since 2.0
     */
    public String getLocation() {
        return location;
    }
    
    /**
     * Sets the physical location of the user.
     * 
     * @param location The user's location to set
     * @since 2.0
     */
    public void setLocation(String location) {
        this.location = location;
    }
}
