import React from 'react';

const DeveloperList = ({ developers }) => {
  const getRoleColor = (role) => {
    switch (role) {
      case 'Frontend':
        return 'bg-blue-100 text-blue-800';
      case 'Backend':
        return 'bg-green-100 text-green-800';
      case 'Full-Stack':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {developers.map((developer) => (
        <div
          key={developer.id}
          className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <h3 className="text-xl font-bold text-gray-800">
              {developer.name}
            </h3>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(
                developer.role
              )}`}
            >
              {developer.role}
            </span>
          </div>

          <div className="mb-4">
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-semibold">Experience:</span>{' '}
              {developer.experience} {developer.experience === 1 ? 'year' : 'years'}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">Tech Stack:</p>
            <div className="flex flex-wrap gap-2">
              {developer.techStack.map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-md font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DeveloperList;

