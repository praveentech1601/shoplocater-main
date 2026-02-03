import React, { useState } from 'react';
import './SearchBar.css';

function SearchBar({ onSearch, onUseCurrentLocation, loading }) {
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (address.trim()) {
      onSearch(address);
    }
  };

  return (
    <div className="SearchBar">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter address or location"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>
      
      <button 
        className="location-button"
        onClick={onUseCurrentLocation}
        disabled={loading}
      >
        {loading ? 'Locating...' : 'Use My Location'}
      </button>
    </div>
  );
}

export default SearchBar;
