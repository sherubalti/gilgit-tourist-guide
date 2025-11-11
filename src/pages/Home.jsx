import { Link } from 'react-router-dom';
import { gilgitAttractions } from '../data/gilgitAttractions';
import { cities } from '../data/citiesData';
import { currentWeather } from '../data/weatherData';
import '../styles/pages/home.css';

const Home = () => {
  const featuredAttractions = gilgitAttractions.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Discover Gilgit Baltistan</h1>
          <p>Explore the majestic mountains, crystal clear lakes, and rich cultural heritage of Pakistan's northern paradise</p>
          <div className="hero-buttons">
            <Link to="/attractions" className="btn btn-primary">Explore Attractions</Link>
            <Link to="/map" className="btn btn-secondary">View Interactive Map</Link>
          </div>
        </div>
      </section>

      {/* Weather Widget */}
      <section className="weather-section">
        <div className="weather-card">
          <h3>Current Weather in {currentWeather.city}</h3>
          <div className="weather-info">
            <span className="temperature">{currentWeather.temperature}</span>
            <span className="condition">{currentWeather.condition}</span>
          </div>
        </div>
      </section>

      {/* Featured Attractions */}
      <section className="featured-section">
        <h2>Featured Attractions</h2>
        <div className="featured-grid">
          {featuredAttractions.map(attraction => (
            <div key={attraction.id} className="featured-card">
              <img src={attraction.image} alt={attraction.name} />
              <div className="featured-content">
                <h3>{attraction.name}</h3>
                <p>{attraction.location}</p>
                <Link to={`/attractions#${attraction.id}`} className="btn btn-outline">Learn More</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cities Info */}
      <section className="cities-section">
        <h2>Major Cities & Towns</h2>
        <div className="cities-grid">
          {cities.map(city => (
            <div key={city.id} className="city-card">
              <h3>{city.name}</h3>
              <p className="city-altitude">Altitude: {city.altitude}</p>
              <p className="city-description">{city.description}</p>
              <div className="city-attractions">
                <strong>Popular Attractions:</strong>
                <ul>
                  {city.attractions.map((attraction, index) => (
                    <li key={index}>{attraction}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;