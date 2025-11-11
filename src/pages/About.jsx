import '../styles/pages/about.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>About Gilgit Baltistan</h1>
        <p>Discover the Roof of the World</p>
      </div>

      <div className="about-content">
        <section className="about-hero">
          <div className="hero-text">
            <h2>The Jewel of Pakistan</h2>
            <p>
              Gilgit-Baltistan is an administrative territory of Pakistan that borders 
              the province of Khyber Pakhtunkhwa to the west, Azad Kashmir to the southwest, 
              Wakhan Corridor of Afghanistan to the northwest, the Xinjiang Uyghur Autonomous 
              Region of China to the north, and the Indian-administered region of Jammu and 
              Kashmir to the south and southeast.
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>72,971 km²</h3>
              <p>Total Area</p>
            </div>
            <div className="stat">
              <h3>1.5 Million</h3>
              <p>Population</p>
            </div>
            <div className="stat">
              <h3>8,611 m</h3>
              <p>Highest Peak (K2)</p>
            </div>
          </div>
        </section>

        <section className="culture-section">
          <h2>Rich Cultural Heritage</h2>
          <div className="culture-grid">
            <div className="culture-card">
              <h3>Languages</h3>
              <p>Shina, Balti, Burushaski, Wakhi, Khowar</p>
            </div>
            <div className="culture-card">
              <h3>Traditional Food</h3>
              <p>Chapshuro, Harissa, Mamtu, Butter Tea</p>
            </div>
            <div className="culture-card">
              <h3>Festivals</h3>
              <p>Navroz, Shandoor Polo Festival, Babusar Festival</p>
            </div>
          </div>
        </section>

        <section className="geography-section">
          <h2>Geographical Wonders</h2>
          <div className="geography-content">
            <p>
              Gilgit-Baltistan is home to some of the world's highest mountains, including 
              five peaks over 8,000 meters. The region contains the longest glaciers outside 
              the polar regions and is the source of the Indus River.
            </p>
            <ul>
              <li>🏔️ Home to K2, the world's second highest mountain</li>
              <li>🧊 Over 5,000 glaciers including Siachen and Biafo</li>
              <li>🌊 Source of the mighty Indus River</li>
              <li>🌄 Three major mountain ranges: Karakoram, Himalaya, Hindu Kush</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;