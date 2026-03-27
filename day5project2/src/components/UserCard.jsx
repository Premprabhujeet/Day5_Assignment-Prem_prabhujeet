// Individual User Card Component
import { useState } from 'react';
import NoteModal from './NoteModal';

function UserCard({ user, onAddNote, notes }) {
  // Get existing note for this user, or empty string if none exists
  const userNote = notes[user.id] || '';
  
  // State to control modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Generate avatar URL using DiceBear API with username as unique seed
  const avatarUrl = `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.username}`;

  return (
    <div className="user-card">
      {/* Card Header - Contains avatar and user name */}
      <div className="card-header">
        <div className="avatar">
          <img 
            src={avatarUrl} 
            alt={user.name}
            className="avatar-image"
          />
        </div>
        <h3 className="user-name">{user.name}</h3>
      </div>
      
      {/* User Details Section - Displays job, department, contact info */}
      <div className="user-details">
        <div className="detail-item">
          <span className="detail-label">Job Title:</span>
          <span className="detail-value">
            {/* Extract first 2 words from catch phrase or use default */}
            {user.company?.catchPhrase?.split(' ').slice(0, 2).join(' ') || 'Marketing Specialist'}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Department:</span>
          <span className="detail-value">
            {/* Extract first 2 words from bs or use default */}
            {user.company?.bs?.split(' ').slice(0, 2).join(' ') || 'Design'}
          </span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{user.email}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Phone:</span>
          <span className="detail-value">{user.phone}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Company:</span>
          <span className="detail-value">{user.company?.name || 'N/A'}</span>
        </div>
      </div>

      {/* Note Preview - Shows existing note if present */}
      {userNote && (
        <div className="note-preview">
          <span className="note-label">📝 Note:</span>
          <p className="note-text">
            {/* Truncate note to 60 characters if too long */}
            {userNote.length > 60 ? userNote.substring(0, 60) + '...' : userNote}
          </p>
        </div>
      )}

      {/* Note Modal Component - Handles adding/editing notes */}
      <NoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={(note) => onAddNote(user.id, note)}
        existingNote={userNote}
      />
    </div>
  );
}

export default UserCard;