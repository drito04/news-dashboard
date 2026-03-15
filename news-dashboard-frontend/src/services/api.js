// src/services/api.js
const BASE = import.meta.env.VITE_API_URL;

export const api = {

  getAllChannels: async () => {
    const res = await fetch(`${BASE}/channels`);
    if (!res.ok) throw new Error('Failed to fetch channels');
    return res.json();
  },

  getChannelsByLanguage: async (language) => {
    const res = await fetch(`${BASE}/channels/language?name=${encodeURIComponent(language)}`);
    if (!res.ok) throw new Error('Failed to fetch channels');
    return res.json();
  },

  getChannelsByState: async (state) => {
    // If National, fetch all national channels directly
    const endpoint = state === 'National'
      ? `${BASE}/channels/state?name=National`
      : `${BASE}/channels/state?name=${encodeURIComponent(state)}`;

    const res = await fetch(endpoint);
    if (!res.ok) throw new Error('Failed to fetch channels');
    const data = await res.json();

    // If no channels found for the state, fall back to National channels
    if (data.length === 0) {
      const fallback = await fetch(`${BASE}/channels/state?name=National`);
      if (!fallback.ok) return [];
      return fallback.json();
    }

    return data;
  },

  getStream: async (youtubeChannelId) => {
    const res = await fetch(`${BASE}/streams?channelId=${youtubeChannelId}`);
    if (!res.ok) throw new Error('Failed to resolve stream');
    return res.json();
  },
};