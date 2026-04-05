package com.backend.kindkart.controller;

import com.backend.kindkart.model.Item;
import com.backend.kindkart.service.ItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * REST Controller for item-related endpoints.
 * 
 * @author KindKart Team
 * @version 3.0
 * @since 2025-10-16
 */
@RestController
@RequestMapping("/api/items")
public class ItemController {
    
    @Autowired
    private ItemService itemService;
    
    /**
     * Add a new item to the system.
     * 
     * @param item The item data from request body
     * @return Response with saved item or error
     */
    @PostMapping
    public ResponseEntity<?> addItem(@RequestBody Item item) {
        try {
            Item savedItem = itemService.addItem(item);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Item added successfully");
            response.put("item", savedItem);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to add item: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    /**
     * Get all items in the system.
     * 
     * @return List of all items
     */
    @GetMapping
    public ResponseEntity<List<Item>> getAllItems() {
        List<Item> items = itemService.getAllItems();
        return ResponseEntity.ok(items);
    }
    
    /**
     * Get all items donated by a specific user.
     * Used for "My Donations" page.
     * 
     * @param userId The ID of the user
     * @return List of items donated by the user
     * @since 2.0
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getItemsByUserId(@PathVariable Long userId) {
        try {
            List<Item> items = itemService.getItemsByUserId(userId);
            Map<String, Object> response = new HashMap<>();
            response.put("userId", userId);
            response.put("totalDonations", items.size());
            response.put("items", items);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", "Failed to fetch user donations: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    /**
     * Get a specific item by ID.
     * 
     * @param itemId The ID of the item
     * @return The item details or error
     * @since 3.0
     */
    @GetMapping("/{itemId}")
    public ResponseEntity<?> getItemById(@PathVariable Long itemId) {
        try {
            Item item = itemService.getItemById(itemId);
            Map<String, Object> response = new HashMap<>();
            response.put("item", item);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
        }
    }
    
    /**
     * Update an existing item.
     * User must own the item (userId must match).
     * 
     * @param itemId The ID of the item to update
     * @param itemUpdates The item data with updates
     * @return Updated item or error
     * @since 3.0
     */
    @PutMapping("/{itemId}")
    public ResponseEntity<?> updateItem(@PathVariable Long itemId, @RequestBody Item itemUpdates) {
        try {
            Item updatedItem = itemService.updateItem(itemId, itemUpdates);
            Map<String, Object> response = new HashMap<>();
            response.put("message", "Item updated successfully");
            response.put("item", updatedItem);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
    
    /**
     * Delete an item.
     * User must own the item (userId must match).
     * 
     * @param itemId The ID of the item to delete
     * @param userId The ID of the user (from query parameter for verification)
     * @return Success message or error
     * @since 3.0
     */
    @DeleteMapping("/{itemId}")
    public ResponseEntity<?> deleteItem(@PathVariable Long itemId, @RequestParam Long userId) {
        try {
            itemService.deleteItem(itemId, userId);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Item deleted successfully");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> error = new HashMap<>();
            error.put("error", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(error);
        }
    }
}
