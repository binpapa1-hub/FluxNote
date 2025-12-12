import { useState, useEffect } from 'react';
import './NoteEditor.css';

const NoteEditor = ({ note, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
    } else {
      setTitle('');
      setContent('');
    }
  }, [note]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      alert('제목 또는 내용을 입력해주세요.');
      return;
    }

    const noteData = {
      id: note?.id || Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date().toISOString(),
      createdAt: note?.createdAt || new Date().toISOString()
    };

    onSave(noteData);
    setTitle('');
    setContent('');
  };

  const handleCancel = () => {
    setTitle('');
    setContent('');
    onCancel();
  };

  return (
    <div className="note-editor">
      <div className="note-editor-header">
        <input
          type="text"
          className="note-editor-title"
          placeholder="제목을 입력하세요..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <textarea
        className="note-editor-content"
        placeholder="메모를 입력하세요..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={10}
      />
      <div className="note-editor-actions">
        <button onClick={handleCancel} className="btn-cancel">
          취소
        </button>
        <button onClick={handleSave} className="btn-save">
          저장
        </button>
      </div>
    </div>
  );
};

export default NoteEditor;

