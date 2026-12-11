
package com.example.backend.order.dto;

import com.example.backend.order.enums.OrderStatus;
import com.example.backend.order.enums.PaymentMethod;
import com.example.backend.order.enums.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class OrderResponse {

    private Long id;
    private String deliveryName;
    private String fullAddress;
    private String landmark;
    private String pinCode;
    private String city;
    private String state;
    private String mobileNumber;

    private BigDecimal totalAmount;
    private OrderStatus status;
    private PaymentMethod paymentMethod;
    private PaymentStatus paymentStatus;
    private LocalDateTime createdAt;

    private String deliveryCompany;
    private String trackingNumber;

    private List<OrderItemResponse> items;

    public OrderResponse(
            Long id,
            String deliveryName,
            String fullAddress,
            String landmark,
            String pinCode,
            String city,
            String state,
            String mobileNumber,
            BigDecimal totalAmount,
            OrderStatus status,
            PaymentMethod paymentMethod,
            PaymentStatus paymentStatus,
            LocalDateTime createdAt,
            String deliveryCompany,
            String trackingNumber,
            List<OrderItemResponse> items
    ) {
        this.id = id;
        this.deliveryName = deliveryName;
        this.fullAddress = fullAddress;
        this.landmark = landmark;
        this.pinCode = pinCode;
        this.city = city;
        this.state = state;
        this.mobileNumber = mobileNumber;
        this.totalAmount = totalAmount;
        this.status = status;
        this.paymentMethod = paymentMethod;
        this.paymentStatus = paymentStatus;
        this.createdAt = createdAt;
        this.deliveryCompany = deliveryCompany;
        this.trackingNumber = trackingNumber;
        this.items = items;
    }

    public Long getId() {
        return id;
    }

    public String getDeliveryName() {
        return deliveryName;
    }

    public String getFullAddress() {
        return fullAddress;
    }

    public String getLandmark() {
        return landmark;
    }

    public String getPinCode() {
        return pinCode;
    }

    public String getCity() {
        return city;
    }

    public String getState() {
        return state;
    }

    public String getMobileNumber() {
        return mobileNumber;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public PaymentStatus getPaymentStatus() {
        return paymentStatus;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public String getDeliveryCompany() {
        return deliveryCompany;
    }

    public String getTrackingNumber() {
        return trackingNumber;
    }

    public List<OrderItemResponse> getItems() {
        return items;
    }
}
