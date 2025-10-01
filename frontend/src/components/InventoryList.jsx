import React, { useState } from 'react';
import { updateInventoryItem, deleteInventoryItem } from '../services/api';
import './InventoryList.css';

const InventoryList = ({ inventory, onItemUpdated, onItemDeleted }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(false);

  const handleEdit = (item) => {
    setEditingId(item.id);
    setEditForm({ ...item });
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleSave = async (id) => {
    try {
      setLoading(true);
      const updatedItem = await updateInventoryItem(id, editForm);
      onItemUpdated(updatedItem);
      setEditingId(null);
      setEditForm({});
    } catch (error) {
      console.error('Error updating item:', error);
      alert('Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        setLoading(true);
        await deleteInventoryItem(id);
        onItemDeleted(id);
      } catch (error) {
        console.error('Error deleting item:', error);
        alert('Failed to delete item');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleInputChange = (field, value) => {
    setEditForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const isLowStock = (item) => item.quantity <= item.reorderLevel;

  if (inventory.length === 0) {
    return (
      <div className="inventory-list">
        <div className="empty-state">
          <p>No inventory items found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="inventory-list">
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Supplier</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item) => (
              <tr key={item.id} className={isLowStock(item) ? 'low-stock' : ''}>
                {editingId === item.id ? (
                  <>
                    <td>
                      <input
                        type="text"
                        value={editForm.name || ''}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="form-control"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={editForm.category || ''}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                        className="form-control"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        value={editForm.quantity || ''}
                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                        className="form-control"
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        step="0.01"
                        value={editForm.price || ''}
                        onChange={(e) => handleInputChange('price', e.target.value)}
                        className="form-control"
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={editForm.supplier || ''}
                        onChange={(e) => handleInputChange('supplier', e.target.value)}
                        className="form-control"
                      />
                    </td>
                    <td>{item.lastUpdated}</td>
                    <td>
                      <button
                        onClick={() => handleSave(item.id)}
                        disabled={loading}
                        className="btn btn-success"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancel}
                        disabled={loading}
                        className="btn btn-danger"
                        style={{ marginLeft: '5px' }}
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>
                      <strong>{item.name}</strong>
                      {isLowStock(item) && (
                        <span className="low-stock-badge">Low Stock</span>
                      )}
                    </td>
                    <td>{item.category}</td>
                    <td>
                      <span className={isLowStock(item) ? 'warning-text' : ''}>
                        {item.quantity}
                      </span>
                      {item.reorderLevel > 0 && (
                        <div className="reorder-info">
                          Reorder at: {item.reorderLevel}
                        </div>
                      )}
                    </td>
                    <td>${item.price}</td>
                    <td>{item.supplier}</td>
                    <td>{item.lastUpdated}</td>
                    <td>
                      <button
                        onClick={() => handleEdit(item)}
                        className="btn btn-primary"
                        style={{ marginRight: '5px' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="btn btn-danger"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="inventory-summary">
        <p>
          Total Items: <strong>{inventory.length}</strong> | 
          Low Stock Items: <strong className="warning-text">
            {inventory.filter(item => isLowStock(item)).length}
          </strong>
        </p>
      </div>
    </div>
  );
};

export default InventoryList;