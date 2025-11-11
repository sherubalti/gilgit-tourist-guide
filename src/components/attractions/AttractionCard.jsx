import '../../styles/components/cards.css';

const AttractionCard = ({ attraction, onClick }) => {
  return (
    <div className="attraction-card" onClick={() => onClick(attraction)}>
      <div className="card-image">
        <img 
          src={attraction.image} 
          alt={attraction.name}
          onError={(e) => {
            e.target.src = '/images/placeholder.jpg';
          }}
        />
        <div className="card-category">{attraction.category}</div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{attraction.name}</h3>
        <p className="card-location">📍 {attraction.location}</p>
        <p className="card-description">{attraction.description}</p>
        
        <div className="card-details">
          <span className="altitude">⛰️ {attraction.altitude}</span>
          <span className="best-time">📅 {attraction.bestTime}</span>
        </div>
        
        <div className="card-activities">
          {attraction.activities.map((activity, index) => (
            <span key={index} className="activity-tag">{activity}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttractionCard;