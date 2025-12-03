import React from 'react';

const SearchFilter = ({ searchTerm, filterRole, onSearchChange, onRoleChange, onSearch }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && onSearch) {
      onSearch();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
          Search by Name or Tech Stack
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            id="search"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Search developers..."
          />
          <button
            type="button"
            onClick={onSearch}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 whitespace-nowrap"
          >
            🔍 Search
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="roleFilter" className="block text-sm font-medium text-gray-700 mb-1">
          Filter by Role
        </label>
        <select
          id="roleFilter"
          value={filterRole}
          onChange={(e) => onRoleChange(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="All">All Roles</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Full-Stack">Full-Stack</option>
        </select>
      </div>

      {(searchTerm || filterRole !== 'All') && (
        <button
          onClick={() => {
            onSearchChange('');
            onRoleChange('All');
          }}
          className="w-full py-2 px-4 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
        >
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default SearchFilter;

