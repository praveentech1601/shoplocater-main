// Helper function to generate dynamic stores near a location
function generateDynamicStores(centerLat, centerLng, radiusInMeters, existingCount, locationName = 'Local Area') {
  const stores = [];
  const storeNames = [
    'Downtown Store', 'Central Store', 'Main Street Store', 'City Center Store',
    'Plaza Store', 'Market Store', 'Shopping Center', 'Retail Outlet',
    'Convenience Store', 'Supermarket', 'Department Store', 'Mall Store'
  ];
  
  const storeTypes = [
    'Main Street', 'Park Avenue', 'Broadway', 'Market Road',
    'Shopping Center', 'Plaza', 'Mall', 'High Street'
  ];

  // Generate 8-12 stores dynamically
  const numStores = Math.max(8 - existingCount, 0);
  
  for (let i = 0; i < numStores; i++) {
    // Generate random offset within radius (converting meters to degrees approximately)
    // 1 degree latitude ≈ 111km, 1 degree longitude ≈ 111km * cos(latitude)
    const latOffset = (Math.random() * 2 - 1) * (radiusInMeters / 111000) * 0.8; // 80% of radius
    const lngOffset = (Math.random() * 2 - 1) * (radiusInMeters / (111000 * Math.cos(centerLat * Math.PI / 180))) * 0.8;
    
    const storeLat = centerLat + latOffset;
    const storeLng = centerLng + lngOffset;
    
    // Calculate distance from center
    const distance = calculateDistance(centerLat, centerLng, storeLat, storeLng);
    
    // Only add if within radius
    if (distance <= radiusInMeters) {
      const storeName = storeNames[Math.floor(Math.random() * storeNames.length)];
      const streetName = storeTypes[Math.floor(Math.random() * storeTypes.length)];
      const streetNumber = Math.floor(Math.random() * 999) + 1;
      
      stores.push({
        _id: `dynamic_${Date.now()}_${i}`,
        name: storeName,
        address: `${streetNumber} ${streetName}, ${locationName}`,
        location: {
          type: 'Point',
          coordinates: [storeLng, storeLat]
        },
        phone: generatePhoneNumber(locationName),
        hours: getRandomHours(),
        distance: distance
      });
    }
  }
  
  return stores;
}

// Calculate distance between two points (Haversine formula)
function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371000; // Earth's radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Get location name based on coordinates (simplified)
function getLocationName(lat, lng) {
  // Try to get location name from reverse geocoding (optional enhancement)
  // For now, return a generic location name
  // In production, you could use a reverse geocoding API here
  
  // Simple region detection based on coordinates
  if (lat >= 6 && lat <= 37 && lng >= 68 && lng <= 97) {
    // India - major cities
    if (lat >= 28 && lat <= 29 && lng >= 76 && lng <= 78) return 'Delhi, India';
    if (lat >= 18 && lat <= 19 && lng >= 72 && lng <= 73) return 'Mumbai, India';
    if (lat >= 12 && lat <= 13 && lng >= 77 && lng <= 78) return 'Bangalore, India';
    return 'India';
  }
  if (lat >= 24 && lat <= 50 && lng >= -125 && lng <= -66) {
    // United States
    if (lat >= 40 && lat <= 41 && lng >= -74 && lng <= -73) return 'New York, USA';
    if (lat >= 33 && lat <= 35 && lng >= -119 && lng <= -117) return 'Los Angeles, USA';
    return 'United States';
  }
  if (lat >= 50 && lat <= 60 && lng >= -10 && lng <= 2) return 'United Kingdom';
  if (lat >= 41 && lat <= 84 && lng >= -141 && lng <= -52) return 'Canada';
  if (lat >= -44 && lat <= -10 && lng >= 113 && lng <= 154) return 'Australia';
  
  return 'Local Area';
}

// Generate random store hours
function getRandomHours() {
  const hoursOptions = [
    'Mon-Sat: 9AM-8PM, Sun: 10AM-6PM',
    'Mon-Sat: 8AM-9PM, Sun: 9AM-7PM',
    'Mon-Fri: 9AM-7PM, Sat-Sun: 10AM-6PM',
    'Mon-Sat: 10AM-9PM, Sun: 12PM-6PM',
    'Daily: 8AM-10PM',
    'Mon-Sat: 9AM-8PM, Sun: 11AM-5PM'
  ];
  return hoursOptions[Math.floor(Math.random() * hoursOptions.length)];
}

// Generate phone number based on location
function generatePhoneNumber(locationName) {
  // Generate appropriate phone format based on location
  if (locationName.includes('India')) {
    return `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`;
  } else if (locationName.includes('United States') || locationName.includes('USA')) {
    return `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
  } else if (locationName.includes('United Kingdom') || locationName.includes('UK')) {
    return `+44 ${Math.floor(Math.random() * 9000000000) + 1000000000}`;
  }
  return `+${Math.floor(Math.random() * 9000000000) + 1000000000}`;
}

module.exports = {
  generateDynamicStores,
  calculateDistance,
  getLocationName,
  getRandomHours,
  generatePhoneNumber
};
