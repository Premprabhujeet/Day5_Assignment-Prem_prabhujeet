import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import UserCard from '../components/UserCard';
import './Home.css';

function Home() {
  // State for storing fetched users data
  const [users, setUsers] = useState([]);
  // State for loading indicator
  const [loading, setLoading] = useState(true);
  // State for storing any error that occurs during fetch
  const [error, setError] = useState(null);

  // useEffect hook to fetch users when component mounts
  useEffect(() => {
    // Fetch users when component mounts
    fetchUsers();
  }, []); // Empty dependency array ensures this runs only once

  // Async function to fetch users from API
  const fetchUsers = async () => {
    try {
      setLoading(true);  // Show loading state
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      
      // Check if response is successful
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      const data = await response.json();  // Parse JSON response
      setUsers(data);  // Store users in state
      setError(null);  // Clear any previous errors
    } catch (err) {
      setError(err.message);  // Store error message
      console.error('Error fetching users:', err);  // Log error to console
    } finally {
      setLoading(false);  // Always turn off loading state
    }
  };

  // Show loading indicator while fetching data
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  // Show error message if fetch failed
  if (error) {
    return (
      <div className="error-container">
        <h2>Error: {error}</h2>
        <button onClick={fetchUsers} className="retry-btn">
          Try Again  {/* Button to retry fetching */}
        </button>
      </div>
    );
  }

  // Main render - display user directory
  return (
    <div className="home-container">
      {/* Header section with title and description */}
      <div className="header">
        <h1>Digital User Directory</h1>
        <p>Click on any user to view detailed profile</p>
      </div>
      
      {/* Grid layout for user cards */}
      <div className="users-grid">
        {users.map((user) => (
          // Link wraps each UserCard to navigate to user profile
          <Link to={`/user/${user.id}`} key={user.id} className="user-link">
            <UserCard user={user} />  {/* Pass user data to card component */}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;