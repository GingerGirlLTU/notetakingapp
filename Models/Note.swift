import Foundation

// Simple model for a note entry
struct Note: Identifiable, Codable {
    let id: UUID
    var content: String  // Full content with date stamps
    var lastModified: Date
    
    init(id: UUID = UUID(), content: String = "", lastModified: Date = Date()) {
        self.id = id
        self.content = content
        self.lastModified = lastModified
    }
}

