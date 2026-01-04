// TypeScript interfaces for data models

export interface Category {
  id: string;
  name: string;
  color: CategoryColor;
  createdAt: Date;
}

export interface Note {
  id: string;
  categoryId: string;
  content: string; // Includes all timestamp entries
  createdAt: Date;
  modifiedAt: Date;
}

// Available colors for categories
export type CategoryColor = 
  | 'blue' 
  | 'green' 
  | 'orange' 
  | 'pink' 
  | 'purple' 
  | 'red' 
  | 'yellow';

// App data structure for localStorage
export interface AppData {
  categories: Category[];
  notes: Note[];
}

