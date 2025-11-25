import React from 'react';
import { EXPENSE_CATEGORIES } from '../constants/categories';

const FilterPanel = ({ filters, onFilterChange }) => {
  const handleCategoryChange = (e) => {
    onFilterChange({
      ...filters,
      category: e.target.value,
    });
  };

  const handleSortChange = (e) => {
    onFilterChange({
      ...filters,
      sortBy: e.target.value,
    });
  };

  const handleDateRangeChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value,
    });
  };

  const handleAmountRangeChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value ? parseFloat(value) : null,
    });
  };

  const handleResetFilters = () => {
    onFilterChange({
      category: 'all',
      startDate: '',
      endDate: '',
      minAmount: null,
      maxAmount: null,
      sortBy: 'recent',
    });
  };

  return (
    <div className="card p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Filters & Sorting</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Category Filter */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Category
          </label>
          <select
            value={filters.category}
            onChange={handleCategoryChange}
            className="input-field"
          >
            <option value="all">All Categories</option>
            {EXPENSE_CATEGORIES.map(category => (
              <option key={category.id} value={category.id}>
                {category.icon} {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Sort By
          </label>
          <select
            value={filters.sortBy}
            onChange={handleSortChange}
            className="input-field"
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
            <option value="highest">Highest Amount</option>
            <option value="lowest">Lowest Amount</option>
          </select>
        </div>

        {/* Start Date */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Start Date
          </label>
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => handleDateRangeChange('startDate', e.target.value)}
            className="input-field"
          />
        </div>

        {/* End Date */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            End Date
          </label>
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => handleDateRangeChange('endDate', e.target.value)}
            className="input-field"
          />
        </div>

        {/* Min Amount */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Min Amount (₹)
          </label>
          <input
            type="number"
            value={filters.minAmount || ''}
            onChange={(e) => handleAmountRangeChange('minAmount', e.target.value)}
            placeholder="0"
            min="0"
            step="0.01"
            className="input-field"
          />
        </div>

        {/* Max Amount */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Max Amount (₹)
          </label>
          <input
            type="number"
            value={filters.maxAmount || ''}
            onChange={(e) => handleAmountRangeChange('maxAmount', e.target.value)}
            placeholder="Unlimited"
            min="0"
            step="0.01"
            className="input-field"
          />
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={handleResetFilters}
        className="btn-secondary mt-6 w-full md:w-auto"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default FilterPanel;
