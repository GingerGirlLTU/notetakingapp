// Main screen component - displays category bubbles
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Category, CategoryColor } from '../models/types';
import { getCategories, addCategory, generateId, initializeExampleData } from '../utils/storage';
import './BubbleGrid.css';

const BubbleGrid: React.FC = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [selectedColor, setSelectedColor] = useState<CategoryColor>('blue');

  // Load categories on mount
  useEffect(() => {
    initializeExampleData();
    setCategories(getCategories());
  }, []);

  // Handle category click - navigate to notes view
  const handleCategoryClick = (categoryId: string) => {
    navigate(`/category/${categoryId}`);
  };

  // Handle add category
  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      const newCategory: Category = {
        id: generateId(),
        name: newCategoryName.trim(),
        color: selectedColor,
        createdAt: new Date()
      };
      
      addCategory(newCategory);
      setCategories(getCategories());
      setNewCategoryName('');
      setSelectedColor('blue');
      setShowAddModal(false);
    }
  };

  // Available colors
  const colors: CategoryColor[] = ['blue', 'green', 'orange', 'pink', 'purple', 'red', 'yellow'];

  return (
    <div className="bubble-grid-container">
      <h1 className="main-title">Заметки</h1>
      
      <div className="bubbles-grid">
        {/* Category bubbles */}
        {categories.map(category => (
          <div
            key={category.id}
            className="category-bubble"
            onClick={() => handleCategoryClick(category.id)}
          >
            <div className={`bubble color-${category.color}`}>
              {category.name.charAt(0).toUpperCase()}
            </div>
            <span className="bubble-label">{category.name}</span>
          </div>
        ))}
        
        {/* Add category button */}
        <div className="category-bubble" onClick={() => setShowAddModal(true)}>
          <div className="bubble add-bubble">
            <span className="plus-icon">+</span>
          </div>
          <span className="bubble-label">Новая</span>
        </div>
      </div>

      {/* Add Category Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Новая категория</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <label>
                <span>Название</span>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Введите название"
                  autoFocus
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleAddCategory();
                    }
                  }}
                />
              </label>
              
              <label>
                <span>Цвет</span>
                <div className="color-picker">
                  {colors.map(color => (
                    <div
                      key={color}
                      className={`color-option color-${color} ${selectedColor === color ? 'selected' : ''}`}
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </label>
            </div>
            
            <div className="modal-footer">
              <button className="btn-secondary" onClick={() => setShowAddModal(false)}>
                Отмена
              </button>
              <button
                className="btn-primary"
                onClick={handleAddCategory}
                disabled={!newCategoryName.trim()}
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BubbleGrid;

