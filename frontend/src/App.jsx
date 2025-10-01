import React, { useState, useEffect } from 'react';
import InventoryList from './components/InventoryList';
import AddItemForm from './components/AddItemForm';
import SearchFilter from './components/SearchFilter';
import { getInventory, getCategories } from './services/api';
import './App.css';

function App() {
  const [inventory, setInventory] = useState([]);
  const [filteredInventory, setFilteredInventory] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchInventory();
    fetchCategories();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const data = await getInventory();
      setInventory(data);
      setFilteredInventory(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch inventory data');
      console.error('Error fetching inventory:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  };

  const handleSearch = (searchTerm, categoryFilter) => {
    let filtered = inventory;

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.supplier.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(item => item.category === categoryFilter);
    }

    setFilteredInventory(filtered);
  };

  const handleItemAdded = (newItem) => {
    setInventory(prev => [...prev, newItem]);
    setFilteredInventory(prev => [...prev, newItem]);
    setSuccess('Item added successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleItemUpdated = (updatedItem) => {
    setInventory(prev => 
      prev.map(item => item.id === updatedItem.id ? updatedItem : item)
    );
    setFilteredInventory(prev => 
      prev.map(item => item.id === updatedItem.id ? updatedItem : item)
    );
    setSuccess('Item updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleItemDeleted = (itemId) => {
    setInventory(prev => prev.filter(item => item.id !== itemId));
    setFilteredInventory(prev => prev.filter(item => item.id !== itemId));
    setSuccess('Item deleted successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const clearFilters = () => {
    setFilteredInventory(inventory);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading inventory...</div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="header">
        <div className="container">
          <h1>InventoryHub</h1>
          <p>Manage your inventory efficiently</p>
        </div>
      </header>

      <div className="container">
        {error && (
          <div className="alert alert-error">
            {error}
            <button onClick={fetchInventory} className="btn btn-primary" style={{ marginLeft: '10px' }}>
              Retry
            </button>
          </div>
        )}

        {success && (
          <div className="alert alert-success">
            {success}
          </div>
        )}

        <div className="grid grid-2">
          <div>
            <div className="card">
              <h2>Add New Item</h2>
              <AddItemForm 
                onItemAdded={handleItemAdded}
                categories={categories}
              />
            </div>
          </div>

          <div>
            <div className="card">
              <h2>Search & Filter</h2>
              <SearchFilter 
                onSearch={handleSearch}
                categories={categories}
                onClear={clearFilters}
              />
            </div>

            <div className="card">
              <h2>Inventory Items ({filteredInventory.length})</h2>
              <InventoryList 
                inventory={filteredInventory}
                onItemUpdated={handleItemUpdated}
                onItemDeleted={handleItemDeleted}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;