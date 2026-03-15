package com.newslocal.backend.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
public class YouTubeClient {

    private final WebClient webClient;

    @Value("${youtube.api.key}")
    private String apiKey;

    public YouTubeClient() {
        this.webClient = WebClient.builder()
                .baseUrl("https://www.googleapis.com/youtube/v3")
                .build();
    }

    // Returns the live video ID for a given YouTube channel ID
    // Returns null if the channel is not currently live
    public String getLiveVideoId(String youtubeChannelId) {
        try {
            YoutubeSearchResponse response = webClient.get()
                    .uri(uri -> uri
                            .path("/search")
                            .queryParam("part", "id")
                            .queryParam("channelId", youtubeChannelId)
                            .queryParam("eventType", "live")
                            .queryParam("type", "video")
                            .queryParam("key", apiKey)
                            .build())
                    .retrieve()
                    .bodyToMono(YoutubeSearchResponse.class)
                    .block();

            if (response != null
                    && response.getItems() != null
                    && !response.getItems().isEmpty()) {
                return response.getItems().get(0).getId().getVideoId();
            }

            return null;

        } catch (Exception e) {
            System.err.println("YouTube API error for channel "
                    + youtubeChannelId + ": " + e.getMessage());
            return null;
        }
    }

    // ── Inner classes to map the YouTube API JSON response ──

    public static class YoutubeSearchResponse {
        private java.util.List<SearchItem> items;
        public java.util.List<SearchItem> getItems() { return items; }
        public void setItems(java.util.List<SearchItem> items) { this.items = items; }
    }

    public static class SearchItem {
        private VideoId id;
        public VideoId getId() { return id; }
        public void setId(VideoId id) { this.id = id; }
    }

    public static class VideoId {
        private String videoId;
        public String getVideoId() { return videoId; }
        public void setVideoId(String videoId) { this.videoId = videoId; }
    }
}
