import { useState } from 'react';
import { gilgitAttractions } from '../data/gilgitAttractions';
import '../styles/pages/map.css';

const Map = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);

  return (
    <div className="map-page">
      <div className="page-header">
        <h1>Interactive Map</h1>
        <p>Explore Gilgit Baltistan's attractions on the map</p>
      </div>

      <div className="map-container">
        <div className="map-placeholder">
          <div className="map-content">
            <h3>🗺️ Interactive Map</h3>
            <p>This would display an interactive map showing all tourist attractions in Gilgit Baltistan.</p>
            
            <div className="map-legend">
              <h4>Attraction Locations:</h4>
              <div className="legend-items">
                {gilgitAttractions.map(attraction => (
                  <div 
                    key={attraction.id} 
                    className="legend-item"
                    onMouseEnter={() => setSelectedLocation(attraction)}
                    onMouseLeave={() => setSelectedLocation(null)}
                  >
                    <span className="marker"></span>
                    <span>{attraction.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedLocation && (
              <div className="location-tooltip">
                <h4>{selectedLocation.name}</h4>
                <p>{selectedLocation.location}</p>
                <p className="location-type">{selectedLocation.category}</p>
              </div>
            )}
          </div>
        </div>

        <div className="map-sidebar">
          <h3>Popular Destinations</h3>
          <div className="destination-list">
            {gilgitAttractions.map(attraction => (
              <div 
                key={attraction.id} 
                className="destination-card"
                onClick={() => setSelectedLocation(attraction)}
              >
                <img src={attraction.image} alt={attraction.name} />
                <div className="destination-info">
                  <h4>{attraction.name}</h4>
                  <p>{attraction.location}</p>
                  <span className="destination-category">{attraction.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;