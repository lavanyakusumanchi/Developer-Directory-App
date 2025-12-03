import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import DeveloperForm from './components/DeveloperForm';
import DeveloperList from './components/DeveloperList';
import SearchFilter from './components/SearchFilter';
import { getDevelopers, addDeveloper } from './services/api';

function App() {
  const [developers, setDevelopers] = useState([]);
  const [filteredDevelopers, setFilteredDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('All');

  useEffect(() => {
    fetchDevelopers();
  }, []);

  useEffect(() => {
    filterDevelopers();
  }, [developers, searchTerm, filterRole]);

  const fetchDevelopers = async () => {
    try {
      setLoading(true);
      const response = await getDevelopers();
      if (response.success) {
        setDevelopers(response.data);
      } else {
        toast.error('Failed to fetch developers');
      }
    } catch (error) {
      toast.error('Error connecting to server');
      console.error('Error fetching developers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDeveloper = async (developerData) => {
    try {
      const response = await addDeveloper(developerData);
      if (response.success) {
        setDevelopers([...developers, response.data]);
        toast.success('Developer added successfully!');
        return true;
      } else {
        toast.error(response.message || 'Failed to add developer');
        return false;
      }
    } catch (error) {
      toast.error('Error adding developer. Please try again.');
      console.error('Error adding developer:', error);
      return false;
    }
  };

  const filterDevelopers = () => {
    let filtered = [...developers];

    // Filter by role
    if (filterRole !== 'All') {
      filtered = filtered.filter(dev => dev.role === filterRole);
    }

    // Filter by search term (name or tech stack)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(dev => {
        const nameMatch = dev.name.toLowerCase().includes(term);
        const techMatch = dev.techStack.some(tech => 
          tech.toLowerCase().includes(term)
        );
        return nameMatch || techMatch;
      });
    }

    setFilteredDevelopers(filtered);
  };

  const handleSearch = () => {
    filterDevelopers();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            👨‍💻 Developer Directory
          </h1>
          <p className="text-gray-600">
            Manage and discover talented developers
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Add New Developer
            </h2>
            <DeveloperForm onSubmit={handleAddDeveloper} />
          </div>

          {/* Search & Filter Section */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Search & Filter
            </h2>
            <SearchFilter
              searchTerm={searchTerm}
              filterRole={filterRole}
              onSearchChange={setSearchTerm}
              onRoleChange={setFilterRole}
              onSearch={handleSearch}
            />
          </div>
        </div>

        {/* Developer List Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Developers ({filteredDevelopers.length})
          </h2>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
              <p className="mt-2 text-gray-600">Loading developers...</p>
            </div>
          ) : filteredDevelopers.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 text-lg">
                {developers.length === 0
                  ? 'No developers added yet. Add your first developer above!'
                  : 'No developers match your search criteria.'}
              </p>
            </div>
          ) : (
            <DeveloperList developers={filteredDevelopers} />
          )}
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default App;

