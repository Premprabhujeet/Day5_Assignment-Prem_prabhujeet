// Component that uses the use() hook to fetch data
import { use, useState } from 'react';
import UserCard from './UserCard';

function UserGallery({ usersPromise }) {
  // Use the use() hook to resolve the promise and get users data
  const users = use(usersPromise);
  
  // State to store notes for each user, keyed by user ID
  const [notes, setNotes] = useState({});

  // Handler function to add or update a note for a specific user
  const handleAddNote = (userId, note) => {
    setNotes(prev => ({
      ...prev,
      [userId]: note  // Store note with userId as the key
    }));
  };

  return (
    <div className="gallery-container">
      {/* Header section with title and description */}
      <header className="gallery-header">
        <h1>User Card Gallery</h1>
        <p className="subtitle">Team Members Directory</p>
      </header>
      
      {/* Grid container for displaying all user cards */}
      <div className="cards-grid">
        {users.map(user => (
          <UserCard
            key={user.id}  // Unique key for React rendering
            user={user}     // Pass user data to card component
            onAddNote={handleAddNote}  // Pass note handler function
            notes={notes}   // Pass current notes state
          />
        ))}
      </div>
    </div>
  );
}

export default UserGallery;