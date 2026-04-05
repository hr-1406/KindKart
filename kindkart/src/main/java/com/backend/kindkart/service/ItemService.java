package com.backend.kindkart.service;

import com.backend.kindkart.model.Item;
import com.backend.kindkart.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service class for item-related business logic.
 * 
 * @author KindKart Team
 * @version 3.0
 * @since 2025-10-16
 */
@Service
public class ItemService {
    
    @Autowired
    private ItemRepository itemRepository;
    
    /**
     * Add a new item to the system.
     * 
     * @param item The item to add
     * @return The saved item with generated ID
     */
    public Item addItem(Item item) {
        return itemRepository.save(item);
    }
    
    /**
     * Get all items in the system.
     * 
     * @return List of all items
     */
    public List<Item> getAllItems() {
        return itemRepository.findAll();
    }
    
    /**
     * Get all items donated by a specific user.
     * Used for "My Donations" feature.
     * 
     * @param userId The ID of the user
     * @return List of items donated by the user
     * @since 2.0
     */
    public List<Item> getItemsByUserId(Long userId) {
        return itemRepository.findByUserId(userId);
    }
    
    /**
     * Get a specific item by ID.
     * 
     * @param itemId The ID of the item
     * @return The item
     * @since 3.0
     */
    public Item getItemById(Long itemId) {
        Optional<Item> item = itemRepository.findById(itemId);
        if (item.isEmpty()) {
            throw new RuntimeException("Item not found");
        }
        return item.get();
    }
    
    /**
     * Update an existing item.
     * Validates that the user owns the item before updating.
     * 
     * @param itemId The ID of the item to update
     * @param itemUpdates The item with updated fields
     * @return The updated item
     * @since 3.0
     */
    public Item updateItem(Long itemId, Item itemUpdates) {
        Optional<Item> existingItemOptional = itemRepository.findById(itemId);
        if (existingItemOptional.isEmpty()) {
            throw new RuntimeException("Item not found");
        }
        
        Item existingItem = existingItemOptional.get();
        
        // Verify ownership - user can only update their own items
        if (!existingItem.getUserId().equals(itemUpdates.getUserId())) {
            throw new RuntimeException("You can only update your own donations");
        }
        
        // Update fields
        existingItem.setName(itemUpdates.getName());
        existingItem.setCategory(itemUpdates.getCategory());
        existingItem.setCondition(itemUpdates.getCondition());
        existingItem.setDescription(itemUpdates.getDescription());
        existingItem.setDonorName(itemUpdates.getDonorName());
        existingItem.setPhoneNumber(itemUpdates.getPhoneNumber());
        existingItem.setEmail(itemUpdates.getEmail());
        existingItem.setLocation(itemUpdates.getLocation());
        
        return itemRepository.save(existingItem);
    }
    
    /**
     * Delete an item.
     * Validates that the user owns the item before deleting.
     * 
     * @param itemId The ID of the item to delete
     * @param userId The ID of the user requesting deletion
     * @since 3.0
     */
    public void deleteItem(Long itemId, Long userId) {
        Optional<Item> itemOptional = itemRepository.findById(itemId);
        if (itemOptional.isEmpty()) {
            throw new RuntimeException("Item not found");
        }
        
        Item item = itemOptional.get();
        
        // Verify ownership - user can only delete their own items
        if (!item.getUserId().equals(userId)) {
            throw new RuntimeException("You can only delete your own donations");
        }
        
        itemRepository.delete(item);
    }
}
