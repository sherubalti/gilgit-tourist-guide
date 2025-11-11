import '../../styles/components/attraction-detail.css';

const AttractionDetail = ({ attraction, onBack }) => {
  if (!attraction) return null;

  return (
    <div className="attraction-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to All Attractions
      </button>

      <div className="detail-header">
        <div className="detail-image">
          <img src={attraction.image} alt={attraction.name} />
        </div>
        
        <div className="detail-info">
          <h1>{attraction.name}</h1>
          <p className="location">📍 {attraction.location}</p>
          <span className="category-badge">{attraction.category}</span>
          
          <div className="quick-facts">
            <div className="fact">
              <strong>Altitude</strong>
              <span>{attraction.altitude}</span>
            </div>
            <div className="fact">
              <strong>Best Time to Visit</strong>
              <span>{attraction.bestTime}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="detail-content">
        <section className="description-section">
          <h2>About {attraction.name}</h2>
          <p>{attraction.description}</p>
        </section>

        <section className="activities-section">
          <h2>Activities</h2>
          <div className="activities-list">
            {attraction.activities.map((activity, index) => (
              <span key={index} className="activity-badge">{activity}</span>
            ))}
          </div>
        </section>

        <section className="travel-info">
          <h2>Travel Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <h3>How to Reach</h3>
              <p>Accessible by road from Gilgit/Skardu. Some locations require hiking or jeep travel.</p>
            </div>
            <div className="info-item">
              <h3>Accommodation</h3>
              <p>Hotels and guesthouses available in nearby towns. Camping possible in many areas.</p>
            </div>
            <div className="info-item">
              <h3>Essential Tips</h3>
              <p>Carry warm clothing, altitude sickness medication, and necessary permits.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AttractionDetail;