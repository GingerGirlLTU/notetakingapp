import SwiftUI

// Main screen with category bubbles
struct MainView: View {
    @StateObject private var dataStore = DataStore()
    @State private var showingAddCategory = false
    @State private var newCategoryName = ""
    @State private var selectedColor: CategoryColor = .blue
    
    var body: some View {
        NavigationStack {
            ZStack {
                // Light background
                Color(white: 0.98)
                    .ignoresSafeArea()
                
                ScrollView {
                    LazyVGrid(columns: [
                        GridItem(.adaptive(minimum: 120), spacing: 20)
                    ], spacing: 30) {
                        // Category bubbles
                        ForEach(dataStore.categories) { category in
                            CategoryBubble(category: category)
                                .onTapGesture {
                                    // Navigation handled by NavigationLink in bubble
                                }
                        }
                        
                        // Add new category button
                        AddCategoryButton {
                            showingAddCategory = true
                        }
                    }
                    .padding(.horizontal, 30)
                    .padding(.vertical, 40)
                }
            }
            .navigationTitle("Заметки")
            .sheet(isPresented: $showingAddCategory) {
                AddCategoryView(
                    categoryName: $newCategoryName,
                    selectedColor: $selectedColor,
                    onSave: {
                        let newCategory = Category(name: newCategoryName, color: selectedColor)
                        dataStore.addCategory(newCategory)
                        newCategoryName = ""
                        selectedColor = .blue
                        showingAddCategory = false
                    }
                )
            }
            .environmentObject(dataStore)
        }
    }
}

// Individual category bubble
struct CategoryBubble: View {
    let category: Category
    @EnvironmentObject var dataStore: DataStore
    
    var body: some View {
        NavigationLink(destination: CategoryNotesView(category: category)) {
            VStack(spacing: 12) {
                // Colored circle
                Circle()
                    .fill(category.color.swiftUIColor)
                    .frame(width: 100, height: 100)
                    .overlay(
                        Text(String(category.name.prefix(1)).uppercased())
                            .font(.system(size: 36, weight: .bold))
                            .foregroundColor(.white)
                    )
                    .shadow(color: category.color.swiftUIColor.opacity(0.3), radius: 8, x: 0, y: 4)
                
                // Category name
                Text(category.name)
                    .font(.system(size: 16, weight: .medium))
                    .foregroundColor(.primary)
            }
        }
        .buttonStyle(PlainButtonStyle())
    }
}

// Add category button
struct AddCategoryButton: View {
    let action: () -> Void
    
    var body: some View {
        Button(action: action) {
            VStack(spacing: 12) {
                Circle()
                    .fill(Color.gray.opacity(0.2))
                    .frame(width: 100, height: 100)
                    .overlay(
                        Image(systemName: "plus")
                            .font(.system(size: 36, weight: .light))
                            .foregroundColor(.gray)
                    )
                
                Text("Новая")
                    .font(.system(size: 16, weight: .medium))
                    .foregroundColor(.gray)
            }
        }
    }
}

