import { useState } from 'react';
import AttractionList from '../components/attractions/AttractionList';
import AttractionDetail from '../components/attractions/AttractionDetail';
import '../styles/pages/attractions.css';

const Attractions = () => {
  const [selectedAttraction, setSelectedAttraction] = useState(null);

  return (
    <div className="attractions-page">
      <div className="page-header">
        <h1>Explore Gilgit Baltistan Attractions</h1>
        <p>Discover the most breathtaking places in Northern Pakistan</p>
      </div>

      {selectedAttraction ? (
        <AttractionDetail 
          attraction={selectedAttraction} 
          onBack={() => setSelectedAttraction(null)}
        />
      ) : (
        <AttractionList onAttractionSelect={setSelectedAttraction} />
      )}
    </div>
  );
};

export default Attractions;