package com.mentalhealth.dto;

import com.mentalhealth.entity.enums.Role;

public class UserDto {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String specialization;
    private boolean active;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }
    
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    
    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }

    public UserDto(Long id, String name, String email, Role role, String specialization, boolean active) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.specialization = specialization;
        this.active = active;
    }
}
