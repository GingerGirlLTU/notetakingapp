import Foundation

// Simple in-memory storage for categories and notes
class DataStore: ObservableObject {
    @Published var categories: [Category] = []
    
    // Dictionary to store notes by category ID
    private var notesByCategory: [UUID: [Note]] = [:]
    
    init() {
        // Add some example categories for testing
        addExampleData()
    }
    
    // Get notes for a category
    func getNotes(for categoryId: UUID) -> [Note] {
        return notesByCategory[categoryId] ?? []
    }
    
    // Add a note to a category
    func addNote(_ note: Note, to categoryId: UUID) {
        if notesByCategory[categoryId] == nil {
            notesByCategory[categoryId] = []
        }
        notesByCategory[categoryId]?.append(note)
        // Sort by last modified date (newest first)
        notesByCategory[categoryId]?.sort { $0.lastModified > $1.lastModified }
    }
    
    // Update an existing note
    func updateNote(_ note: Note, in categoryId: UUID) {
        guard var notes = notesByCategory[categoryId] else { return }
        if let index = notes.firstIndex(where: { $0.id == note.id }) {
            notes[index] = note
            notesByCategory[categoryId] = notes
            // Re-sort after update
            notesByCategory[categoryId]?.sort { $0.lastModified > $1.lastModified }
        }
    }
    
    // Add a new category
    func addCategory(_ category: Category) {
        categories.append(category)
    }
    
    // Delete a category
    func deleteCategory(_ category: Category) {
        categories.removeAll { $0.id == category.id }
        notesByCategory.removeValue(forKey: category.id)
    }
    
    // Delete a note
    func deleteNote(_ note: Note, from categoryId: UUID) {
        notesByCategory[categoryId]?.removeAll { $0.id == note.id }
    }
    
    // Example data for testing
    private func addExampleData() {
        let category1 = Category(name: "Дневник", color: .blue)
        let category2 = Category(name: "Идеи", color: .green)
        
        categories = [category1, category2]
        
        // Add example note
        let exampleNote = Note(
            content: "03.03.2026 — 14:32\nСегодня было тяжело, но я справилась",
            lastModified: Date()
        )
        addNote(exampleNote, to: category1.id)
    }
}

