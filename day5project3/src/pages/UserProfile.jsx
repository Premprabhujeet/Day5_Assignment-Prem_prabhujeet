import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './UserProfile.css';

function UserProfile() {
  // Get the user ID from the URL parameters
  const { id } = useParams();
  // Hook for programmatic navigation
  const navigate = useNavigate();
  // State for storing user data
  const [user, setUser] = useState(null);
  // State for loading indicator
  const [loading, setLoading] = useState(true);
  // State for error handling
  const [error, setError] = useState(null);

  // Fetch user details when component mounts or ID changes
  useEffect(() => {
    fetchUserDetails();
  }, [id]); // Re-run effect when ID changes

  // Async function to fetch user details from API
  const fetchUserDetails = async () => {
    try {
      setLoading(true);  // Show loading state
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      
      // Check if user exists
      if (!response.ok) {
        throw new Error('User not found');
      }
      
      const data = await response.json();  // Parse JSON response
      setUser(data);  // Store user data in state
      setError(null);  // Clear any previous errors
    } catch (err) {
      setError(err.message);  // Store error message
      console.error('Error fetching user:', err);  // Log error to console
    } finally {
      setLoading(false);  // Always turn off loading state
    }
  };

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading user profile...</p>
      </div>
    );
  }

  // Show error message if user not found or fetch failed
  if (error) {
    return (
      <div className="error-container">
        <h2>Error: {error}</h2>
        <button onClick={() => navigate('/')} className="back-btn">
          Back to Home
        </button>
      </div>
    );
  }

  // Generate avatar URL using DiceBear API with username as seed
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.username}`;

  // Main render - display user profile details
  return (
    <div className="profile-container">
      {/* Back button to navigate to home page */}
      <button onClick={() => navigate('/')} className="back-btn">
        ← Back to Directory
      </button>
      
      <div className="profile-card">
        {/* Profile header with avatar, name and username */}
        <div className="profile-header">
          <div className="avatar">
            <img 
              src={avatarUrl} 
              alt={user.name}
              className="avatar-image-large"
            />
          </div>
          <h1>{user.name}</h1>
          <p className="username">@{user.username}</p>
        </div>
        
        {/* User details sections */}
        <div className="profile-info">
          {/* Contact Information Section */}
          <div className="info-section">
            <h3>Contact Information</h3>
            <div className="info-item">
              <strong>Email:</strong>
              <a href={`mailto:${user.email}`}>{user.email}</a>  {/* Mailto link */}
            </div>
            <div className="info-item">
              <strong>Phone:</strong>
              <a href={`tel:${user.phone}`}>{user.phone}</a>  {/* Tel link for phones */}
            </div>
            <div className="info-item">
              <strong>Website:</strong>
              <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                {user.website}  {/* Opens website in new tab */}
              </a>
            </div>
          </div>
          
          {/* Address Section */}
          <div className="info-section">
            <h3>Address</h3>
            <div className="info-item">
              <strong>Street:</strong> {user.address.street}
            </div>
            <div className="info-item">
              <strong>Suite:</strong> {user.address.suite}
            </div>
            <div className="info-item">
              <strong>City:</strong> {user.address.city}
            </div>
            <div className="info-item">
              <strong>Zipcode:</strong> {user.address.zipcode}
            </div>
          </div>
          
          {/* Company Information Section */}
          <div className="info-section">
            <h3>Company</h3>
            <div className="info-item">
              <strong>Name:</strong> {user.company.name}
            </div>
            <div className="info-item">
              <strong>Catch Phrase:</strong> {user.company.catchPhrase}
            </div>
            <div className="info-item">
              <strong>BS:</strong> {user.company.bs}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;