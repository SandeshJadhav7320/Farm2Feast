
package com.example.backend.Wholesale.dto;

import jakarta.validation.constraints.*;

public class WholesaleRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 150)
    private String businessName;

    @NotBlank(message = "Phone number is required")
    @Pattern(
        regexp = "^[+]?[0-9\\s-]{10,15}$",
        message = "Enter a valid phone number"
    )
    private String phone;

    @NotBlank(message = "Email is required")
    @Email(message = "Enter a valid email")
    @Size(max = 150)
    private String email;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1 kg")
    private Integer quantity;

    public String getBusinessName() {
        return businessName;
    }

    public void setBusinessName(String businessName) {
        this.businessName = businessName;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }
}
