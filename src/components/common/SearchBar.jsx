// import '../../styles/components/search.css';
import '../../styles/components/search.css';

const SearchBar = ({ onSearch, placeholder = "Search attractions..." }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch(e.target.value)}
        className="search-input"
      />
      <span className="search-icon">🔍</span>
    </div>
  );
};

export default SearchBar;