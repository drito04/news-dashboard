package com.newslocal.backend.service;

import com.newslocal.backend.client.YouTubeClient;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class StreamService {

    @Autowired
    private YouTubeClient youTubeClient;

    public Map<String, String> resolveStream(String youtubeChannelId) {
        Map<String, String> result = new HashMap<>();

        String videoId = youTubeClient.getLiveVideoId(youtubeChannelId);

        if (videoId != null) {
            result.put("status", "live");
            result.put("youtubeChannelId", youtubeChannelId);
            result.put("videoId", videoId);
            result.put("embedUrl",
                    "https://www.youtube.com/embed/" + videoId + "?autoplay=1");
            result.put("watchUrl",
                    "https://www.youtube.com/watch?v=" + videoId);
        } else {
            result.put("status", "offline");
            result.put("youtubeChannelId", youtubeChannelId);
            result.put("embedUrl", null);
            result.put("watchUrl",
                    "https://www.youtube.com/channel/" + youtubeChannelId);
        }

        return result;
    }
}
