# Notes App - React + TypeScript

A minimalist notes application built with React, TypeScript, and Vite. Designed for journal-style entries with automatic date/time stamping.

## Features

- **Category Bubbles**: Colorful circular bubbles representing note categories
- **Automatic Date Stamping**: Automatically adds date/time stamps when creating or editing notes
- **Diary-Style Notes**: Each time you return to a note, a new date stamp is added, creating a diary-like structure
- **Clean Design**: Minimalist interface with light backgrounds and smooth animations
- **Responsive**: Works on both desktop and mobile devices
- **Local Storage**: Data persists in browser's localStorage

## Project Structure

```
src/
  components/
    BubbleGrid.tsx       # Category bubbles display
    NotesView.tsx        # List of notes in category
    NoteEditor.tsx       # Editor with auto-timestamp
  models/
    types.ts             # TypeScript interfaces
  utils/
    storage.ts           # localStorage helpers
    dateUtils.ts         # Date formatting
  App.tsx                # Main app with routing
  index.tsx              # Entry point
```

## How to Run

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Architecture

### Simple Explanation

The app has three main screens:
1. **Main Screen**: Shows category bubbles in a grid
2. **Category Screen**: Shows list of notes in a category
3. **Editor Screen**: Text editor with automatic date stamping

Data is stored in the browser's localStorage using utility functions. React Router handles navigation between screens.

### Key Components

- **BubbleGrid**: Main screen with category bubbles
- **NotesView**: Displays notes for a selected category
- **NoteEditor**: Text editor that automatically adds date stamps

### Data Models

- **Category**: Has id, name, color, and creation date
- **Note**: Has id, categoryId, content (with timestamps), and dates

### Date Stamping Logic

When you open a note:
- If it's new: Adds a date stamp at the top
- If it's existing: Adds a new date stamp at the top (before existing content)

This creates a diary-like structure where each editing session gets its own timestamp.

## Technologies Used

- **React 18**: UI library
- **TypeScript**: Type safety
- **React Router**: Navigation
- **Vite**: Build tool
- **CSS Modules**: Styling (separate CSS files)

## Future Enhancements

- Add persistence to backend
- Add search functionality
- Add note deletion
- Add category editing/deletion
- Migrate to React Native

## Notes

- Code is organized into separate files for maintainability
- All components use functional components and hooks
- Code is commented for beginners
- Follows React best practices
- Mobile-responsive design
- Touch-friendly UI elements

