package com.itsm.platform.controller;

import com.itsm.platform.model.Asset;
import com.itsm.platform.model.Ticket;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ItsmController {

    private final AtomicInteger ticketCounter = new AtomicInteger(1045);
    private final List<Ticket> tickets = new ArrayList<>(List.of(
        new Ticket("INC-1042", "VPN gateway timeout for remote engineering", "High", "In Progress", "A. Sharma"),
        new Ticket("INC-1043", "Laptop docking station replacement request", "Low", "Open", "R. Verma"),
        new Ticket("INC-1044", "SSO login failure on staging portal", "Critical", "Resolved", "K. Nair")
    ));

    private final List<Asset> assets = List.of(
        new Asset("AST-881", "MacBook Pro 16\" M3", "Priya Menon", "Assigned"),
        new Asset("AST-882", "Dell PowerEdge R750", "DC-Rack-B4", "Active"),
        new Asset("AST-883", "ThinkPad X1 Carbon", "Unassigned Pool", "Available")
    );

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "UP", "service", "springboot-service");
    }

    @GetMapping("/tickets")
    public List<Ticket> getTickets() {
        return tickets;
    }

    @PostMapping("/tickets")
    @ResponseStatus(HttpStatus.CREATED)
    public Ticket createTicket(@RequestBody Map<String, String> payload) {
        String title = payload.getOrDefault("title", "").trim();
        String priority = payload.getOrDefault("priority", "Medium");
        Ticket created = new Ticket(
            "INC-" + ticketCounter.getAndIncrement(),
            title.isEmpty() ? "Untitled Service Request" : title,
            priority,
            "Open",
            "Unassigned"
        );
        tickets.add(0, created);
        return created;
    }

    @GetMapping("/assets")
    public List<Asset> getAssets() {
        return assets;
    }
}