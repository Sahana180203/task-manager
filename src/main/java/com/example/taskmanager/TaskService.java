package com.example.taskmanager;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

@Service
public class TaskService {
    private final List<Task> tasks = new ArrayList<>();

    public List<Task> getAll() {
        return tasks;
    }

    public Task create(String title) {
        Task task = new Task(UUID.randomUUID().toString(), title);
        tasks.add(task);
        return task;
    }

    public Task updateStatus(String id, boolean completed) {
        for (Task task : tasks) {
            if (task.getId().equals(id)) {
                task.setCompleted(completed);
                return task;
            }
        }
        return null;
    }

    public boolean delete(String id) {
        return tasks.removeIf(task -> task.getId().equals(id));
    }
}