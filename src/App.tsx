// Main App component with routing
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BubbleGrid from './components/BubbleGrid';
import NotesView from './components/NotesView';
import NoteEditor from './components/NoteEditor';
import './App.css';

/**
 * Main App Component
 * 
 * Architecture:
 * - Uses React Router for navigation between screens
 * - Three main routes:
 *   1. / - Main screen with category bubbles
 *   2. /category/:categoryId - Notes list for a category
 *   3. /note/:noteId - Note editor (noteId can be "new" for new notes)
 * 
 * Data is stored in localStorage and managed through utility functions
 * All components are functional components using React hooks
 */
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Routes>
          {/* Main screen - category bubbles */}
          <Route path="/" element={<BubbleGrid />} />
          
          {/* Category notes list */}
          <Route path="/category/:categoryId" element={<NotesView />} />
          
          {/* Note editor */}
          <Route path="/note/:noteId" element={<NoteEditor />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;

