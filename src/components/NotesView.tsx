// Category notes list view
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Category, Note } from '../models/types';
import { getCategories, getNotesByCategory } from '../utils/storage';
import { formatDisplayDate, isDateStampLine } from '../utils/dateUtils';
import './NotesView.css';

const NotesView: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);

  // Load category and notes
  useEffect(() => {
    if (categoryId) {
      const categories = getCategories();
      const foundCategory = categories.find(cat => cat.id === categoryId);
      
      if (foundCategory) {
        setCategory(foundCategory);
        setNotes(getNotesByCategory(categoryId));
      } else {
        // Category not found, redirect to home
        navigate('/');
      }
    }
  }, [categoryId, navigate]);

  // Handle note click - navigate to editor
  const handleNoteClick = (noteId: string) => {
    navigate(`/note/${noteId}`);
  };

  // Handle add note
  const handleAddNote = () => {
    if (categoryId) {
      navigate(`/note/new?categoryId=${categoryId}`);
    }
  };

  // Get preview text from note content
  const getPreviewText = (content: string): string => {
    const lines = content.split('\n');
    for (const line of lines) {
      if (line.trim() && !isDateStampLine(line)) {
        return line.substring(0, 50) + (line.length > 50 ? '...' : '');
      }
    }
    return 'Пустая заметка';
  };

  if (!category) {
    return (
      <div className="notes-view-container">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="notes-view-container">
      <div className="notes-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          ←
        </button>
        <h1 className="category-title">{category.name}</h1>
        <button className="add-btn" onClick={handleAddNote}>
          +
        </button>
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <p>Нет заметок</p>
        </div>
      ) : (
        <div className="notes-list">
          {notes.map(note => (
            <div
              key={note.id}
              className="note-item"
              onClick={() => handleNoteClick(note.id)}
            >
              <div className="note-preview">{getPreviewText(note.content)}</div>
              <div className="note-date">{formatDisplayDate(note.modifiedAt)}</div>
              <span className="note-arrow">→</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotesView;

