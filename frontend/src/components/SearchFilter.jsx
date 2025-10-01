import React, { useState } from 'react';
import './SearchFilter.css';

const SearchFilter = ({ onSearch, categories, onClear }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value, categoryFilter);
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategoryFilter(value);
    onSearch(searchTerm, value);
  };

  const handleClear = () => {
    setSearchTerm('');
    setCategoryFilter('');
    onClear();
  };

  return (
    <div className="search-filter">
      <div className="search-controls">
        <div className="form-group">
          <label htmlFor="search">Search Items</label>
          <input
            type="text"
            id="search"
            value={searchTerm}
            onChange={handleSearchChange}
            className="form-control"
            placeholder="Search by name or supplier..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Filter by Category</label>
          <select
            id="category"
            value={categoryFilter}
            onChange={handleCategoryChange}
            className="form-control"
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {(searchTerm || categoryFilter) && (
          <div className="clear-filters">
            <button
              type="button"
              onClick={handleClear}
              className="btn btn-danger"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <div className="search-tips">
        <p>💡 Search by item name or supplier. Use category filter to narrow results.</p>
      </div>
    </div>
  );
};

export default SearchFilter;