import SwiftUI

// Screen showing notes in a category
struct CategoryNotesView: View {
    let category: Category
    @EnvironmentObject var dataStore: DataStore
    @State private var showingAddNote = false
    
    var notes: [Note] {
        dataStore.getNotes(for: category.id)
    }
    
    var body: some View {
        ZStack {
            // Light background
            Color(white: 0.98)
                .ignoresSafeArea()
            
            if notes.isEmpty {
                // Empty state
                VStack(spacing: 20) {
                    Image(systemName: "note.text")
                        .font(.system(size: 60))
                        .foregroundColor(.gray.opacity(0.5))
                    Text("Нет заметок")
                        .font(.system(size: 18))
                        .foregroundColor(.gray)
                }
            } else {
                ScrollView {
                    LazyVStack(spacing: 20) {
                        ForEach(notes) { note in
                            NavigationLink(destination: NoteEditorView(note: note, categoryId: category.id)) {
                                NoteBubble(note: note)
                            }
                            .buttonStyle(PlainButtonStyle())
                        }
                    }
                    .padding(.horizontal, 20)
                    .padding(.vertical, 30)
                }
            }
        }
        .navigationTitle(category.name)
        .navigationBarTitleDisplayMode(.large)
        .toolbar {
            ToolbarItem(placement: .navigationBarTrailing) {
                Button(action: {
                    showingAddNote = true
                }) {
                    Image(systemName: "plus")
                        .font(.system(size: 18, weight: .semibold))
                }
            }
        }
        .sheet(isPresented: $showingAddNote) {
            // Create new note and open editor
            let newNote = Note()
            dataStore.addNote(newNote, to: category.id)
            NoteEditorView(note: newNote, categoryId: category.id)
                .environmentObject(dataStore)
        }
    }
}

// Individual note bubble
struct NoteBubble: View {
    let note: Note
    
    // Get preview text (first line after date stamps)
    private var previewText: String {
        let lines = note.content.components(separatedBy: .newlines)
        // Find first non-empty line that's not a date stamp
        for line in lines {
            if !line.isEmpty && !line.contains("—") {
                return String(line.prefix(50)) + (line.count > 50 ? "..." : "")
            }
        }
        return "Пустая заметка"
    }
    
    // Format date
    private var dateString: String {
        let formatter = DateFormatter()
        formatter.dateStyle = .medium
        formatter.timeStyle = .short
        return formatter.string(from: note.lastModified)
    }
    
    var body: some View {
        HStack(alignment: .top, spacing: 15) {
            // Preview text
            VStack(alignment: .leading, spacing: 8) {
                Text(previewText)
                    .font(.system(size: 16))
                    .foregroundColor(.primary)
                    .lineLimit(2)
                
                Text(dateString)
                    .font(.system(size: 12))
                    .foregroundColor(.gray)
            }
            
            Spacer()
            
            // Arrow indicator
            Image(systemName: "chevron.right")
                .font(.system(size: 14))
                .foregroundColor(.gray.opacity(0.5))
        }
        .padding(20)
        .background(Color.white)
        .cornerRadius(16)
        .shadow(color: Color.black.opacity(0.05), radius: 8, x: 0, y: 2)
    }
}

