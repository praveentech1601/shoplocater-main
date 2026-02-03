import React from 'react';
import './StoreList.css';

function StoreList({ stores, loading, userLocation, radius }) {
  // Format distance
  const formatDistance = (distanceInMeters) => {
    if (!distanceInMeters) return '';
    if (distanceInMeters < 1000) {
      return `${Math.round(distanceInMeters)}m away`;
    } else {
      return `${(distanceInMeters / 1000).toFixed(2)}km away`;
    }
  };

  if (loading) {
    return (
      <div className="StoreList">
        <div className="store-list-header">
          <h2>Nearby Stores</h2>
          {userLocation && (
            <div className="search-info">
              <span className="location-badge">📍 Searching within {radius / 1000}km</span>
            </div>
          )}
        </div>
        <div className="loading">Loading stores...</div>
      </div>
    );
  }

  if (stores.length === 0) {
    return (
      <div className="StoreList">
        <div className="store-list-header">
          <h2>Nearby Stores</h2>
          {userLocation && (
            <div className="search-info">
              <span className="location-badge">📍 Search radius: {radius / 1000}km</span>
            </div>
          )}
        </div>
        <div className="no-stores">
          <p>No stores found within {radius / 1000}km radius.</p>
          <p className="hint">Try increasing the search radius or searching in a different location.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="StoreList">
      <div className="store-list-header">
        <h2>Stores Found ({stores.length})</h2>
        {userLocation && (
          <div className="search-info">
            <span className="location-badge">📍 Within {radius / 1000}km radius</span>
            <span className="location-coords">
              {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
            </span>
          </div>
        )}
      </div>
      <div className="store-items">
        {stores.map((store, index) => (
          <div key={store._id || index} className="store-item">
            <div className="store-image-container">
              {store.image ? (
                <img src={store.image} alt={store.name} className="store-image" />
              ) : (
                <div className="store-image-placeholder">
                  <span className="store-icon">🏪</span>
                </div>
              )}
            </div>
            <div className="store-content">
              <div className="store-header">
                <h3>{store.name}</h3>
                {store.distance && (
                  <span className="store-distance">{formatDistance(store.distance)}</span>
                )}
              </div>
              <p className="store-address">📍 {store.address}</p>
              <div className="store-details">
                {store.phone && (
                  <p className="store-phone">
                    <span className="icon">📞</span> {store.phone}
                  </p>
                )}
                {store.hours && (
                  <p className="store-hours">
                    <span className="icon">🕐</span> {store.hours}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StoreList;
