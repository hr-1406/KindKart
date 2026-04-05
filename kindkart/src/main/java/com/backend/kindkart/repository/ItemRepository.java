package com.backend.kindkart.repository;

import com.backend.kindkart.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for Item entity.
 * Provides database access methods for item operations.
 * 
 * @author KindKart Team
 * @version 2.0
 * @since 2025-10-16
 */
@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    
    /**
     * Find all items donated by a specific user.
     * Used for "My Donations" feature.
     * 
     * @param userId The ID of the user
     * @return List of items donated by the user
     * @since 2.0
     */
    List<Item> findByUserId(Long userId);
}
