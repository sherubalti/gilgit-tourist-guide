import { useState } from 'react';
import AttractionCard from './AttractionCard';
import SearchBar from '../common/SearchBar';
import { gilgitAttractions, categories } from '../../data/gilgitAttractions';
import '../../styles/components/cards.css';

const AttractionList = ({ onAttractionSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredAttractions = gilgitAttractions.filter(attraction => {
    const matchesSearch = attraction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         attraction.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || attraction.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="attractions-container">
      <div className="filters-section">
        <SearchBar onSearch={setSearchTerm} placeholder="Search attractions or locations..." />
        
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="results-info">
        <p>Found {filteredAttractions.length} attractions</p>
      </div>

      <div className="attraction-grid">
        {filteredAttractions.map(attraction => (
          <AttractionCard
            key={attraction.id}
            attraction={attraction}
            onClick={onAttractionSelect}
          />
        ))}
      </div>

      {filteredAttractions.length === 0 && (
        <div className="no-results">
          <p>No attractions found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default AttractionList;