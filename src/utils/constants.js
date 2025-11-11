export const APP_CONFIG = {
  name: "Gilgit Baltistan Explorer",
  version: "1.0.0",
  description: "Tourist Information & Guide System for Gilgit Baltistan",
  author: "GB Tourism Board"
};

export const MAP_CONFIG = {
  defaultCenter: { lat: 35.9200, lng: 74.7150 }, // Gilgit coordinates
  defaultZoom: 8,
  mapStyle: "outdoors-v11"
};

export const WEATHER_API = {
  baseUrl: "https://api.openweathermap.org/data/2.5",
  // Note: In production, you would use environment variables for the API key
  apiKey: "your-api-key-here"
};

export const CATEGORY_COLORS = {
  nature: "#10B981",
  cultural: "#F59E0B",
  recreational: "#3B82F6",
  adventure: "#EF4444"
};