import Foundation
import SwiftUI

// Simple model for a category (folder) of notes
struct Category: Identifiable, Codable {
    let id: UUID
    var name: String
    var color: CategoryColor
    
    init(id: UUID = UUID(), name: String, color: CategoryColor) {
        self.id = id
        self.name = name
        self.color = color
    }
}

// Available colors for categories
enum CategoryColor: String, Codable, CaseIterable {
    case blue = "blue"
    case green = "green"
    case orange = "orange"
    case pink = "pink"
    case purple = "purple"
    case red = "red"
    case yellow = "yellow"
    
    // Convert to SwiftUI Color
    var swiftUIColor: Color {
        switch self {
        case .blue: return .blue
        case .green: return .green
        case .orange: return .orange
        case .pink: return .pink
        case .purple: return .purple
        case .red: return .red
        case .yellow: return .yellow
        }
    }
}

