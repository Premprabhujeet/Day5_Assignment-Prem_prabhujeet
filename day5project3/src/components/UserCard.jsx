import './UserCard.css';

function UserCard({ user }) {
  // Generate a unique avatar URL using DiceBear API with username as seed
  // This ensures each user gets a consistent, unique avatar
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.username}`;
  
  return (
    <div className="user-card">
      {/* Avatar section - displays user's profile picture */}
      <div className="user-avatar">
        <img 
          src={avatarUrl}      // Dynamic avatar URL based on username
          alt={user.name}      // Accessible alt text with user's name
          className="avatar-image"
        />
      </div>
      
      {/* User information section */}
      <div className="user-info">
        <h3>{user.name}</h3>                    {/* User's full name */}
        <p className="user-email">{user.email}</p>      {/* User's email address */}
        <p className="user-company">{user.company.name}</p>  {/* User's company name */}
      </div>
    </div>
  );
}

export default UserCard;