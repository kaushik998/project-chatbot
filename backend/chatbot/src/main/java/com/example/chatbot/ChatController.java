package com.example.chatbot;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
public class ChatController {

    @PostMapping("/chat")
    public String chat(@RequestBody String message) {
        return "Bot: " + message;
    }
}