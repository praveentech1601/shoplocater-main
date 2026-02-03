import React, { useState, useEffect } from 'react';
import MapComponent from './components/MapComponent';
import SearchBar from './components/SearchBar';
import StoreList from './components/StoreList';
import './App.css';

function App() {
  const [userLocation, setUserLocation] = useState(null);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [radius, setRadius] = useState(5000); // 5km default

  // Get user's current location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const location = {
          lat: position.coords.latitude,
          lng: position.coords.longitude
        };
        setUserLocation(location);
        fetchStores(location.lat, location.lng);
      },
      (err) => {
        setError('Unable to retrieve your location: ' + err.message);
        setLoading(false);
      }
    );
  };

  // Fetch stores from API
  const fetchStores = async (lat, lng) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `http://localhost:5000/api/stores?latitude=${lat}&longitude=${lng}&radius=${radius}`
      );
      
      const data = await response.json();
      
      if (!response.ok) {
        // Use error message from backend if available
        const errorMsg = data.error || 'Failed to fetch stores';
        throw new Error(errorMsg);
      }

      setStores(data);
      setLoading(false);
    } catch (err) {
      let errorMessage = 'Error fetching stores: ' + err.message;
      
      // Provide helpful hints for common errors
      if (err.message.includes('index')) {
        errorMessage += '. Please run "npm run seed" in the backend directory.';
      } else if (err.message.includes('Database not connected')) {
        errorMessage += ' Make sure MongoDB is running.';
      }
      
      setError(errorMessage);
      setLoading(false);
    }
  };

  // Handle address search
  const handleAddressSearch = async (address) => {
    try {
      setLoading(true);
      setError(null);
      
      // Using Nominatim OpenStreetMap geocoding (free, no API key needed)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
      );
      
      if (!response.ok) {
        throw new Error('Failed to geocode address');
      }

      const data = await response.json();
      
      if (data.length === 0) {
        throw new Error('Address not found');
      }

      const location = {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon)
      };
      
      setUserLocation(location);
      fetchStores(location.lat, location.lng);
    } catch (err) {
      setError('Error geocoding address: ' + err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    // Optionally get location on mount
    // getCurrentLocation();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Store Locator</h1>
      </header>
      
      <div className="App-container">
        <div className="App-sidebar">
          <SearchBar 
            onSearch={handleAddressSearch}
            onUseCurrentLocation={getCurrentLocation}
            loading={loading}
          />
          
          <div className="radius-control">
            <label htmlFor="radius">Search Radius (meters):</label>
            <input
              id="radius"
              type="number"
              min="1000"
              max="50000"
              step="1000"
              value={radius}
              onChange={(e) => {
                const newRadius = parseInt(e.target.value);
                setRadius(newRadius);
                if (userLocation) {
                  fetchStores(userLocation.lat, userLocation.lng);
                }
              }}
            />
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <StoreList 
            stores={stores} 
            loading={loading} 
            userLocation={userLocation}
            radius={radius}
          />
        </div>
        
        <div className="App-map">
          <MapComponent 
            userLocation={userLocation}
            stores={stores}
            radius={radius}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
