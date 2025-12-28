package com.taskapp.controller;

import com.taskapp.model.Task;
import com.taskapp.model.User;
import com.taskapp.repository.UserRepository;
import com.taskapp.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    @Autowired
    TaskService taskService;

    @Autowired
    UserRepository userRepository;

    @Autowired
    private org.springframework.messaging.simp.SimpMessagingTemplate messagingTemplate;

    @GetMapping
    public List<Task> getAllTasks(Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName()).get();
        return taskService.getTasksByUser(user);
    }

    @PostMapping
    public Task createTask(@RequestBody Task task, Authentication authentication) {
        User user = userRepository.findByUsername(authentication.getName()).get();
        task.setUser(user);
        Task savedTask = taskService.createTask(task);
        messagingTemplate.convertAndSend("/topic/tasks", savedTask);
        return savedTask;
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(@PathVariable Long id, @RequestBody Task taskDetails) {
        return taskService.getTaskById(id)
                .map(task -> {
                    task.setTitle(taskDetails.getTitle());
                    task.setDescription(taskDetails.getDescription());
                    task.setStatus(taskDetails.getStatus());
                    task.setDueDate(taskDetails.getDueDate());
                    Task updatedTask = taskService.updateTask(task);
                    messagingTemplate.convertAndSend("/topic/tasks", updatedTask);
                    return ResponseEntity.ok(updatedTask);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.ok().build();
    }
}
