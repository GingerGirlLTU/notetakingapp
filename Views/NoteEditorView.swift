import SwiftUI

// Note editor with automatic date/time stamping
struct NoteEditorView: View {
    @Environment(\.dismiss) var dismiss
    @EnvironmentObject var dataStore: DataStore
    
    let categoryId: UUID
    @State private var note: Note
    @State private var hasAddedDateInThisSession = false
    @FocusState private var isEditorFocused: Bool
    
    init(note: Note, categoryId: UUID) {
        self.categoryId = categoryId
        _note = State(initialValue: note)
    }
    
    var body: some View {
        NavigationStack {
            ZStack {
                // Light background
                Color(white: 0.98)
                    .ignoresSafeArea()
                
                TextEditor(text: $note.content)
                    .font(.system(size: 17))
                    .padding(20)
                    .focused($isEditorFocused)
                    .onAppear {
                        // Reset flag when view appears (new editing session)
                        hasAddedDateInThisSession = false
                        // Add date stamp when editor appears
                        addDateStampIfNeeded()
                        // Focus the editor
                        DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) {
                            isEditorFocused = true
                        }
                    }
                    .onChange(of: isEditorFocused) { focused in
                        if focused {
                            addDateStampIfNeeded()
                        }
                    }
            }
            .navigationTitle("Заметка")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Готово") {
                        saveNote()
                        dismiss()
                    }
                }
            }
        }
    }
    
    // Add date stamp when opening note (once per editing session)
    private func addDateStampIfNeeded() {
        guard !hasAddedDateInThisSession else { return }
        
        let dateFormatter = DateFormatter()
        dateFormatter.dateFormat = "dd.MM.yyyy — HH:mm"
        let dateString = dateFormatter.string(from: Date())
        
        // Check if note already has content
        if note.content.isEmpty {
            // New note: just add date
            note.content = dateString + "\n"
        } else {
            // Existing note: add new date stamp at the top (before existing content)
            // This creates a diary-like structure with multiple date entries
            note.content = dateString + "\n\n" + note.content
        }
        
        hasAddedDateInThisSession = true
        note.lastModified = Date()
    }
    
    // Save note to data store
    private func saveNote() {
        note.lastModified = Date()
        
        // Check if note exists in data store
        let existingNotes = dataStore.getNotes(for: categoryId)
        if existingNotes.contains(where: { $0.id == note.id }) {
            dataStore.updateNote(note, in: categoryId)
        } else {
            dataStore.addNote(note, to: categoryId)
        }
    }
}

