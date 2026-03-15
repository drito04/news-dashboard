package com.newslocal.backend.controller;

import com.newslocal.backend.service.StreamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/streams")
public class StreamController {

    @Autowired
    private StreamService streamService;

    @GetMapping
    public ResponseEntity<Map<String, String>> getStream(
            @RequestParam String channelId) {

        Map<String, String> result = streamService.resolveStream(channelId);
        return ResponseEntity.ok(result);
    }
}
