// Note editor component with automatic date/time stamping
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Note } from '../models/types';
import { getNotesByCategory, addNote, updateNote, generateId } from '../utils/storage';
import { formatDateStamp, isDateStampLine } from '../utils/dateUtils';
import './NoteEditor.css';

const NoteEditor: React.FC = () => {
  const { noteId } = useParams<{ noteId: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  const categoryId = searchParams.get('categoryId') || '';
  const isNewNote = noteId === 'new';
  
  const [content, setContent] = useState('');
  const [hasAddedDateInSession, setHasAddedDateInSession] = useState(false);

  // Load note or initialize new one
  useEffect(() => {
    if (isNewNote) {
      // New note - start with empty content
      setContent('');
      setHasAddedDateInSession(false);
    } else if (noteId) {
      // Load existing note
      const notes = getNotesByCategory(categoryId);
      const note = notes.find(n => n.id === noteId);
      
      if (note) {
        setContent(note.content);
        setHasAddedDateInSession(false);
      } else {
        // Note not found, redirect back
        navigate(`/category/${categoryId}`);
        return;
      }
    }
  }, [noteId, categoryId, isNewNote, navigate]);

  // Add date stamp when content is loaded and editor is ready
  useEffect(() => {
    if (hasAddedDateInSession) return;
    
    // Wait a bit for textarea to be ready
    const timer = setTimeout(() => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      
      const dateString = formatDateStamp(new Date());
      const isNew = isNewNote || content.trim() === '';
      
      if (isNew) {
        // New note: just add date
        const newContent = dateString + '\n';
        setContent(newContent);
        
        // Set cursor position after date
        setTimeout(() => {
          if (textareaRef.current) {
            const pos = dateString.length + 1;
            textareaRef.current.setSelectionRange(pos, pos);
            textareaRef.current.focus();
          }
        }, 10);
      } else if (content.trim() !== '') {
        // Existing note: add new date stamp at the top
        const newContent = dateString + '\n\n' + content;
        setContent(newContent);
        
        // Set cursor position after the new date
        setTimeout(() => {
          if (textareaRef.current) {
            const pos = dateString.length + 1;
            textareaRef.current.setSelectionRange(pos, pos);
            textareaRef.current.focus();
          }
        }, 10);
      }
      
      setHasAddedDateInSession(true);
    }, 150);
    
    return () => clearTimeout(timer);
  }, [content, isNewNote, hasAddedDateInSession]);

  // Handle save
  const handleSave = () => {
    if (!categoryId) return;
    
    const now = new Date();
    
    if (isNewNote) {
      // Create new note
      const newNote: Note = {
        id: generateId(),
        categoryId: categoryId,
        content: content,
        createdAt: now,
        modifiedAt: now
      };
      addNote(newNote);
    } else if (noteId) {
      // Update existing note
      const notes = getNotesByCategory(categoryId);
      const existingNote = notes.find(n => n.id === noteId);
      
      if (existingNote) {
        const updatedNote: Note = {
          ...existingNote,
          content: content,
          modifiedAt: now
        };
        updateNote(updatedNote);
      }
    }
    
    // Navigate back to category view
    navigate(`/category/${categoryId}`);
  };

  // Handle back button
  const handleBack = () => {
    if (categoryId) {
      navigate(`/category/${categoryId}`);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="note-editor-container">
      <div className="editor-header">
        <button className="back-btn" onClick={handleBack}>
          ←
        </button>
        <h2 className="editor-title">Заметка</h2>
        <button className="save-btn" onClick={handleSave}>
          Готово
        </button>
      </div>
      
      <textarea
        ref={textareaRef}
        className="note-textarea"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Начните писать..."
        autoFocus
      />
    </div>
  );
};

export default NoteEditor;

