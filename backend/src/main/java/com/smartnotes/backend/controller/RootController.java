package com.smartnotes.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

/**
 * La app React corre en otro puerto (Vite, p. ej. 5173). Aquí solo hay API bajo /api/*.
 */
@RestController
@CrossOrigin(origins = "*")
public class RootController {

    @GetMapping("/")
    public Map<String, Object> root() {
        return Map.of(
                "service", "SmartNotes API",
                "ui", "Run the frontend (npm run dev) and open http://localhost:5173",
                "endpoints", Map.of(
                        "notes", "/api/notes",
                        "categories", "/api/categories"
                )
        );
    }
}
