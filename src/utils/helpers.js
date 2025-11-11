// Format altitude display
export const formatAltitude = (altitude) => {
  return altitude.replace('m', ' meters');
};

// Filter attractions by category
export const filterByCategory = (attractions, category) => {
  if (category === 'all') return attractions;
  return attractions.filter(attraction => attraction.category === category);
};

// Search attractions by name or location
export const searchAttractions = (attractions, searchTerm) => {
  if (!searchTerm) return attractions;
  
  const term = searchTerm.toLowerCase();
  return attractions.filter(attraction =>
    attraction.name.toLowerCase().includes(term) ||
    attraction.location.toLowerCase().includes(term) ||
    attraction.description.toLowerCase().includes(term)
  );
};

// Get unique categories from attractions
export const getUniqueCategories = (attractions) => {
  const categories = [...new Set(attractions.map(attraction => attraction.category))];
  return categories.map(category => ({
    id: category,
    name: category.charAt(0).toUpperCase() + category.slice(1)
  }));
};

// Sort attractions by various criteria
export const sortAttractions = (attractions, sortBy) => {
  const sorted = [...attractions];
  
  switch (sortBy) {
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case 'location':
      return sorted.sort((a, b) => a.location.localeCompare(b.location));
    case 'altitude':
      return sorted.sort((a, b) => {
        const altA = parseInt(a.altitude);
        const altB = parseInt(b.altitude);
        return altB - altA; // Highest first
      });
    default:
      return sorted;
  }
};