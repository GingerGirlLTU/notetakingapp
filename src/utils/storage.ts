// localStorage utility functions

import { AppData, Category, Note } from '../models/types';

const STORAGE_KEY = 'notesApp';

/**
 * Load all data from localStorage
 */
export function loadData(): AppData {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { categories: [], notes: [] };
    }
    
    const data = JSON.parse(stored);
    
    // Convert date strings back to Date objects
    return {
      categories: (data.categories || []).map((cat: any) => ({
        ...cat,
        createdAt: new Date(cat.createdAt)
      })),
      notes: (data.notes || []).map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        modifiedAt: new Date(note.modifiedAt)
      }))
    };
  } catch (error) {
    console.error('Error loading data:', error);
    return { categories: [], notes: [] };
  }
}

/**
 * Save all data to localStorage
 */
export function saveData(data: AppData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

/**
 * Add a new category
 */
export function addCategory(category: Category): void {
  const data = loadData();
  data.categories.push(category);
  saveData(data);
}

/**
 * Get all categories
 */
export function getCategories(): Category[] {
  return loadData().categories;
}

/**
 * Get notes for a specific category
 */
export function getNotesByCategory(categoryId: string): Note[] {
  const data = loadData();
  return data.notes
    .filter(note => note.categoryId === categoryId)
    .sort((a, b) => b.modifiedAt.getTime() - a.modifiedAt.getTime());
}

/**
 * Add a new note
 */
export function addNote(note: Note): void {
  const data = loadData();
  data.notes.push(note);
  saveData(data);
}

/**
 * Update an existing note
 */
export function updateNote(updatedNote: Note): void {
  const data = loadData();
  const index = data.notes.findIndex(note => note.id === updatedNote.id);
  
  if (index !== -1) {
    data.notes[index] = updatedNote;
    saveData(data);
  }
}

/**
 * Delete a note
 */
export function deleteNote(noteId: string): void {
  const data = loadData();
  data.notes = data.notes.filter(note => note.id !== noteId);
  saveData(data);
}

/**
 * Delete a category and all its notes
 */
export function deleteCategory(categoryId: string): void {
  const data = loadData();
  data.categories = data.categories.filter(cat => cat.id !== categoryId);
  data.notes = data.notes.filter(note => note.categoryId !== categoryId);
  saveData(data);
}

/**
 * Initialize with example data (only if storage is empty)
 */
export function initializeExampleData(): void {
  const data = loadData();
  
  if (data.categories.length === 0) {
    const cat1: Category = {
      id: generateId(),
      name: 'Дневник',
      color: 'blue',
      createdAt: new Date()
    };
    
    const cat2: Category = {
      id: generateId(),
      name: 'Идеи',
      color: 'green',
      createdAt: new Date()
    };
    
    const exampleNote: Note = {
      id: generateId(),
      categoryId: cat1.id,
      content: '03.03.2026 — 14:32\nСегодня было тяжело, но я справилась',
      createdAt: new Date(),
      modifiedAt: new Date()
    };
    
    data.categories = [cat1, cat2];
    data.notes = [exampleNote];
    saveData(data);
  }
}

/**
 * Generate a unique ID
 */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

