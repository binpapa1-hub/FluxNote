import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import NoteEditor from '../components/NoteEditor';
import NoteCard from '../components/NoteCard';
import './Notes.css';

const Notes = () => {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadNotes();
  }, [user]);

  const loadNotes = () => {
    if (!user) return;
    
    const userNotes = JSON.parse(
      localStorage.getItem(`notes_${user.id}`) || '[]'
    );
    // Sort by updatedAt descending
    const sortedNotes = userNotes.sort((a, b) => {
      const dateA = new Date(a.updatedAt || a.createdAt);
      const dateB = new Date(b.updatedAt || b.createdAt);
      return dateB - dateA;
    });
    setNotes(sortedNotes);
  };

  const handleSaveNote = (noteData) => {
    if (!user) return;

    const userNotes = JSON.parse(
      localStorage.getItem(`notes_${user.id}`) || '[]'
    );

    const existingIndex = userNotes.findIndex(n => n.id === noteData.id);
    
    if (existingIndex >= 0) {
      userNotes[existingIndex] = noteData;
    } else {
      userNotes.push(noteData);
    }

    localStorage.setItem(`notes_${user.id}`, JSON.stringify(userNotes));
    loadNotes();
    setEditingNote(null);
  };

  const handleDeleteNote = (noteId) => {
    if (!user) return;
    
    if (window.confirm('정말 이 메모를 삭제하시겠습니까?')) {
      const userNotes = JSON.parse(
        localStorage.getItem(`notes_${user.id}`) || '[]'
      );
      const filteredNotes = userNotes.filter(n => n.id !== noteId);
      localStorage.setItem(`notes_${user.id}`, JSON.stringify(filteredNotes));
      loadNotes();
      setEditingNote(null);
    }
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewNote = () => {
    setEditingNote(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredNotes = notes.filter(note => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      (note.title || '').toLowerCase().includes(query) ||
      (note.content || '').toLowerCase().includes(query)
    );
  });

  return (
    <div className="notes-container">
      <header className="notes-header">
        <div className="header-content">
          <h1>📝 FluxNote</h1>
          <div className="header-actions">
            <span className="user-name">{user?.name}님</span>
            <button onClick={logout} className="btn-logout">
              로그아웃
            </button>
          </div>
        </div>
      </header>

      <main className="notes-main">
        <div className="notes-content">
          <div className="notes-toolbar">
            <button onClick={handleNewNote} className="btn-new-note">
              + 새 메모
            </button>
            <div className="search-box">
              <input
                type="text"
                placeholder="메모 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          {(editingNote !== null || notes.length === 0) && (
            <NoteEditor
              note={editingNote}
              onSave={handleSaveNote}
              onCancel={() => setEditingNote(null)}
            />
          )}

          <div className="notes-list">
            {filteredNotes.length === 0 ? (
              <div className="empty-state">
                {searchQuery ? (
                  <>
                    <p>검색 결과가 없습니다.</p>
                    <button onClick={() => setSearchQuery('')} className="btn-clear-search">
                      검색 초기화
                    </button>
                  </>
                ) : (
                  <p>메모가 없습니다. 새 메모를 작성해보세요!</p>
                )}
              </div>
            ) : (
              filteredNotes.map(note => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={handleEditNote}
                  onDelete={handleDeleteNote}
                />
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Notes;

