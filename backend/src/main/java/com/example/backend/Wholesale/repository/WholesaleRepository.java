
package com.example.backend.Wholesale.repository;

import com.example.backend.Wholesale.entity.WholesaleEnquiry;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface WholesaleRepository
        extends JpaRepository<WholesaleEnquiry, Long> {

    List<WholesaleEnquiry> findAllByOrderByCreatedAtDesc();
}
