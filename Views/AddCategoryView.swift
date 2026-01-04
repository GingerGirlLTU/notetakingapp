import SwiftUI

// Sheet for adding a new category
struct AddCategoryView: View {
    @Environment(\.dismiss) var dismiss
    @Binding var categoryName: String
    @Binding var selectedColor: CategoryColor
    
    let onSave: () -> Void
    
    var body: some View {
        NavigationStack {
            Form {
                Section("Название") {
                    TextField("Введите название", text: $categoryName)
                }
                
                Section("Цвет") {
                    LazyVGrid(columns: [
                        GridItem(.adaptive(minimum: 60), spacing: 15)
                    ], spacing: 15) {
                        ForEach(CategoryColor.allCases, id: \.self) { color in
                            ColorSelectionCircle(
                                color: color,
                                isSelected: selectedColor == color
                            ) {
                                selectedColor = color
                            }
                        }
                    }
                    .padding(.vertical, 10)
                }
            }
            .navigationTitle("Новая категория")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    Button("Отмена") {
                        dismiss()
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button("Сохранить") {
                        if !categoryName.isEmpty {
                            onSave()
                        }
                    }
                    .disabled(categoryName.isEmpty)
                }
            }
        }
    }
}

// Color selection circle
struct ColorSelectionCircle: View {
    let color: CategoryColor
    let isSelected: Bool
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            Circle()
                .fill(color.swiftUIColor)
                .frame(width: 50, height: 50)
                .overlay(
                    Circle()
                        .stroke(Color.primary, lineWidth: isSelected ? 3 : 0)
                )
                .overlay(
                    Image(systemName: "checkmark")
                        .font(.system(size: 20, weight: .bold))
                        .foregroundColor(.white)
                        .opacity(isSelected ? 1 : 0)
                )
        }
    }
}

