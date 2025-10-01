import React, { useState } from 'react';
import { createInventoryItem } from '../services/api';
import './AddItemForm.css';

const AddItemForm = ({ onItemAdded, categories }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    price: '',
    supplier: '',
    reorderLevel: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
    }
    if (!formData.quantity || formData.quantity < 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    if (!formData.price || formData.price < 0) {
      newErrors.price = 'Valid price is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      const newItem = await createInventoryItem({
        ...formData,
        quantity: parseInt(formData.quantity),
        price: parseFloat(formData.price),
        reorderLevel: parseInt(formData.reorderLevel) || 0
      });
      
      onItemAdded(newItem);
      
      // Reset form
      setFormData({
        name: '',
        category: '',
        quantity: '',
        price: '',
        supplier: '',
        reorderLevel: ''
      });
      setErrors({});
      
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Failed to add item. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      e.preventDefault();
      const newCategory = e.target.value.trim();
      if (!categories.includes(newCategory)) {
        // In a real app, you might want to save this to the backend
        setFormData(prev => ({
          ...prev,
          category: newCategory
        }));
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-item-form">
      <div className="form-group">
        <label htmlFor="name">Item Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`form-control ${errors.name ? 'error' : ''}`}
          placeholder="Enter item name"
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>
        <input
          type="text"
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          onKeyDown={handleAddCategory}
          list="categories"
          className={`form-control ${errors.category ? 'error' : ''}`}
          placeholder="Enter or select category"
        />
        <datalist id="categories">
          {categories.map(category => (
            <option key={category} value={category} />
          ))}
        </datalist>
        {errors.category && <span className="error-text">{errors.category}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            className={`form-control ${errors.quantity ? 'error' : ''}`}
            placeholder="0"
            min="0"
          />
          {errors.quantity && <span className="error-text">{errors.quantity}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="price">Price ($) *</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className={`form-control ${errors.price ? 'error' : ''}`}
            placeholder="0.00"
            step="0.01"
            min="0"
          />
          {errors.price && <span className="error-text">{errors.price}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="supplier">Supplier</label>
          <input
            type="text"
            id="supplier"
            name="supplier"
            value={formData.supplier}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter supplier name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="reorderLevel">Reorder Level</label>
          <input
            type="number"
            id="reorderLevel"
            name="reorderLevel"
            value={formData.reorderLevel}
            onChange={handleChange}
            className="form-control"
            placeholder="0"
            min="0"
          />
        </div>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="btn btn-primary btn-block"
      >
        {loading ? 'Adding Item...' : 'Add to Inventory'}
      </button>

      <div className="form-note">
        <p>* Required fields</p>
      </div>
    </form>
  );
};

export default AddItemForm;