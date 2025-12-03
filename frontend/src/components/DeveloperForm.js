import React, { useState } from 'react';

const DeveloperForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: 'Frontend',
    techStack: '',
    experience: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.techStack.trim()) {
      newErrors.techStack = 'Tech stack is required';
    }

    const experience = parseFloat(formData.experience);
    if (!formData.experience || isNaN(experience) || experience < 0) {
      newErrors.experience = 'Valid experience (years) is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    const success = await onSubmit({
      name: formData.name.trim(),
      role: formData.role,
      techStack: formData.techStack.trim(),
      experience: parseFloat(formData.experience)
    });

    if (success) {
      // Reset form
      setFormData({
        name: '',
        role: 'Frontend',
        techStack: '',
        experience: ''
      });
      setErrors({});
    }
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
            errors.name ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter developer name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
          Role *
        </label>
        <select
          id="role"
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Full-Stack">Full-Stack</option>
        </select>
      </div>

      <div>
        <label htmlFor="techStack" className="block text-sm font-medium text-gray-700 mb-1">
          Tech Stack * (comma-separated)
        </label>
        <input
          type="text"
          id="techStack"
          name="techStack"
          value={formData.techStack}
          onChange={handleChange}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
            errors.techStack ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., React, Node.js, MongoDB"
        />
        {errors.techStack && (
          <p className="mt-1 text-sm text-red-600">{errors.techStack}</p>
        )}
      </div>

      <div>
        <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
          Experience (Years) *
        </label>
        <input
          type="number"
          id="experience"
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          min="0"
          step="0.1"
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
            errors.experience ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., 3.5"
        />
        {errors.experience && (
          <p className="mt-1 text-sm text-red-600">{errors.experience}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition-colors ${
          isSubmitting
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
        }`}
      >
        {isSubmitting ? 'Adding...' : 'Add Developer'}
      </button>
    </form>
  );
};

export default DeveloperForm;

