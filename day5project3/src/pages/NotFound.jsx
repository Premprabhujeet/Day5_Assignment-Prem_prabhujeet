import { Link, useNavigate } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  // Hook to programmatically navigate between routes
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <div className="not-found-content">
        {/* 404 error code display */}
        <div className="error-code">404</div>
        
        {/* Main error heading */}
        <h1>Page Not Found</h1>
        
        {/* Error description message */}
        <p>Oops! The page you're looking for doesn't exist or has been moved.</p>
        
        {/* Specific suggestion for the invalid route */}
        <p className="suggestion">
          The route <code>/wijkeke</code> is not a valid page in our directory.
        </p>
        
        {/* Action buttons container */}
        <div className="action-buttons">
          {/* Link to navigate back to home page */}
          <Link to="/" className="home-btn">
            🏠 Go to Home
          </Link>
          
          {/* Button to go back to previous page in browser history */}
          <button onClick={() => navigate(-1)} className="back-btn-404">
            ← Go Back
          </button>
        </div>
        
        {/* Section showing all valid routes in the application */}
        <div className="suggested-links">
          <h3>Valid Routes:</h3>
          <ul>
            <li><Link to="/">Home - View all users</Link></li>
            <li><Link to="/user/1">User Profile (ID: 1)</Link></li>
            <li><Link to="/user/2">User Profile (ID: 2)</Link></li>
            <li><Link to="/user/3">User Profile (ID: 3)</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default NotFound;