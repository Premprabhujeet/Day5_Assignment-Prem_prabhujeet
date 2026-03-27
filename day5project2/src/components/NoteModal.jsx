// NoteModal Component for adding/editing notes
import { useState } from 'react';

function NoteModal({ isOpen, onClose, onSave, existingNote }) {
  const [noteText, setNoteText] = useState(existingNote || '');

  if (!isOpen) return null;


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>Add Notes</h3>
        <textarea
          className="note-textarea"
          value={noteText}
        //   onChange={(e) => setNoteText(e.target.value)}
          placeholder="Write your notes here..."
          rows={4}
        />
        <div className="modal-buttons">
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave}>
            Save Note
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteModal;