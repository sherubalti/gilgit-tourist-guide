// import '../../styles/components/footer.css';
import '../../styles/components/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Gilgit Baltistan Explorer</h3>
          <p>Discover the breathtaking beauty of Northern Pakistan's most stunning region.</p>
        </div>
        
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/attractions">Popular Attractions</a></li>
            <li><a href="/map">Interactive Map</a></li>
            <li><a href="/about">About Region</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: info@gilgitexplorer.com</p>
          <p>Phone: +92 123 456 7890</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Gilgit Baltistan Explorer. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;