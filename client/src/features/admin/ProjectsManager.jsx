import React, { useState, useEffect } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';
import { Trash2, Plus, Image as ImageIcon } from 'lucide-react';

const ProjectsManager = () => {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', image: null });
  const [loading, setLoading] = useState(false);

  // Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await httpClient.get(ENDPOINTS.PROJECTS);
      setProjects(res.data.data || res.data || []);
    } catch (err) {
      console.error("Failed to fetch projects");
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image) return alert("Please select an image");
    
    setLoading(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('image', formData.image);

    try {
      await httpClient.post(ENDPOINTS.ADMIN_PROJECTS, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Project added successfully!');
      setFormData({ name: '', description: '', image: null });
      fetchProjects(); // Refresh list
    } catch (err) {
      console.error(err);
      alert('Failed to add project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800">Project Management</h2>

      {/* Add Project Form */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Plus size={20} className="text-blue-600" /> Add New Project
        </h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Project Name" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <textarea 
              placeholder="Project Description" 
              required
              rows="4"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg h-40 flex flex-col items-center justify-center text-gray-500 bg-gray-50 hover:bg-gray-100 transition cursor-pointer relative">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => setFormData({...formData, image: e.target.files[0]})}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                {formData.image ? (
                  <span className="text-blue-600 font-medium">{formData.image.name}</span>
                ) : (
                  <>
                    <ImageIcon size={32} className="mb-2" />
                    <span>Click to upload image</span>
                  </>
                )}
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded font-bold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Uploading...' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>

      {/* Existing Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project._id} className="bg-white rounded-lg shadow overflow-hidden border border-gray-100 group">
            <div className="h-48 overflow-hidden">
                <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
            </div>
            <div className="p-4">
              <h4 className="font-bold text-lg">{project.name}</h4>
              <p className="text-gray-500 text-sm mt-1 line-clamp-2">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsManager;