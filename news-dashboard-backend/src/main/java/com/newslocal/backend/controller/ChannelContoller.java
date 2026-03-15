package com.newslocal.backend.controller;

import com.newslocal.backend.model.Channels;
import com.newslocal.backend.repository.ChannelRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/channels")
public class ChannelContoller {

    @Autowired
    private ChannelRepository channelRepository;

    @GetMapping
    public List<Channels> getAllChannels() {
        return channelRepository.findAll();
    }

    @GetMapping("/language")
    public List<Channels> getByLanguage(@RequestParam String name) {
        return channelRepository.findByLanguage(name);
    }

    @GetMapping("/state")
    public List<Channels> getByState(@RequestParam String name) {
        return channelRepository.findByStateProvince(name);
    }

    @GetMapping("/country")
    public List<Channels> getByCountry(@RequestParam String name) {
        return channelRepository.findByCountry(name);
    }
}
