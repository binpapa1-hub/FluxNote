import './NoteCard.css';

const NoteCard = ({ note, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateContent = (content, maxLength = 100) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <div className="note-card">
      <div className="note-card-header">
        <h3>{note.title || '제목 없음'}</h3>
        <div className="note-card-actions">
          <button onClick={() => onEdit(note)} className="btn-edit" aria-label="수정">
            ✏️
          </button>
          <button onClick={() => onDelete(note.id)} className="btn-delete" aria-label="삭제">
            🗑️
          </button>
        </div>
      </div>
      <p className="note-card-content">{truncateContent(note.content || '')}</p>
      <div className="note-card-footer">
        <span className="note-date">{formatDate(note.updatedAt || note.createdAt)}</span>
      </div>
    </div>
  );
};

export default NoteCard;

