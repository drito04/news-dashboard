// src/services/api.js
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const api = {
  getChannels: (city, region) =>
    fetch(`${BASE}/channels?city=${city}&region=${region}`).then(r => r.json()),

  getStream: (channelId) =>
    fetch(`${BASE}/streams/${channelId}`).then(r => r.json()),

  getNews: (city, category) =>
    fetch(`${BASE}/news?city=${city}&category=${category}`).then(r => r.json()),

  geocode: (lat, lng) =>
    fetch(`${BASE}/geocode?lat=${lat}&lng=${lng}`).then(r => r.json()),
};
```

---

### Component Files
Each component function becomes its own file. The rule is simple:

one component function = one file```