package com.itsm.platform.model;

public record Ticket(
    String id,
    String title,
    String priority,
    String status,
    String assignee
) {}
