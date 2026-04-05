package com.backend.kindkart.service;

import com.backend.kindkart.model.User;
import com.backend.kindkart.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.Optional;

/**
 * Service class for user-related business logic.
 * 
 * @author KindKart Team
 * @version 3.0
 * @since 2025-10-16
 */
@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Register a new user.
     * 
     * @param user The user to register
     * @return The registered user with ID
     */
    public User registerUser(User user) {
        // Check if email already exists
        Optional<User> existingUser = userRepository.findByEmail(user.getEmail());
        if (existingUser.isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        return userRepository.save(user);
    }
    
    /**
     * Authenticate user login.
     * 
     * @param email User's email
     * @param password User's password
     * @return The authenticated user
     */
    public User login(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        
        // Basic password check (no encryption yet)
        if (!user.get().getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }
        
        return user.get();
    }
    
    /**
     * Get user information by ID.
     * 
     * @param userId The ID of the user
     * @return The user information
     * @since 3.0
     */
    public User getUserById(Long userId) {
        Optional<User> user = userRepository.findById(userId);
        if (user.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        return user.get();
    }
    
    /**
     * Update user information.
     * Allows updating name, phoneNumber, and location.
     * 
     * @param userId The ID of the user to update
     * @param updates Map containing field names and new values
     * @return The updated user
     * @since 3.0
     */
    public User updateUser(Long userId, Map<String, String> updates) {
        Optional<User> userOptional = userRepository.findById(userId);
        if (userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }
        
        User user = userOptional.get();
        
        // Update allowed fields
        if (updates.containsKey("name")) {
            user.setName(updates.get("name"));
        }
        if (updates.containsKey("phoneNumber")) {
            user.setPhoneNumber(updates.get("phoneNumber"));
        }
        if (updates.containsKey("location")) {
            user.setLocation(updates.get("location"));
        }
        
        // Note: Email and password updates should be handled separately for security
        
        return userRepository.save(user);
    }
}
