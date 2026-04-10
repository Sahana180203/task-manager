package com.example.taskmanager;

import java.time.LocalDateTime;

public class Task {
    private String id;
    private String title;
    private boolean completed;
    private String createdAt;

    public Task(String id, String title) {
        this.id = id;
        this.title = title;
        this.completed = false;
        this.createdAt = LocalDateTime.now().toString();
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public boolean isCompleted() { return completed; }
    public String getCreatedAt() { return createdAt; }

    public void setId(String id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setCompleted(boolean completed) { this.completed = completed; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }
}