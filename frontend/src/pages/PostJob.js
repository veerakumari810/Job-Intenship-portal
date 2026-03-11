import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const PostJob = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        company: '',
        location: '',
        type: 'full-time',
        category: '',
        description: '',
        requirements: [''],
        salary: {
            min: '',
            max: '',
            currency: 'INR'
        }
    });

    useEffect(() => {
        if (id) {
            fetchJobDetails();
        }
    }, [id]);

    const fetchJobDetails = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get(`http://localhost:5000/api/jobs/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const job = res.data.job;
            setFormData({
                title: job.title || '',
                company: job.company || '',
                location: job.location || '',
                type: job.type || 'full-time',
                category: job.category || '',
                description: job.description || '',
                requirements: job.requirements || [''],
                salary: job.salary || { min: '', max: '', currency: 'INR' }
            });
        } catch (error) {
            console.error('Error fetching job:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('salary.')) {
            const field = name.split('.')[1];
            setFormData({
                ...formData,
                salary: { ...formData.salary, [field]: value }
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleRequirementChange = (index, value) => {
        const newRequirements = [...formData.requirements];
        newRequirements[index] = value;
        setFormData({ ...formData, requirements: newRequirements });
    };

    const addRequirement = () => {
        setFormData({
            ...formData,
            requirements: [...formData.requirements, '']
        });
    };

    const removeRequirement = (index) => {
        const newRequirements = formData.requirements.filter((_, i) => i !== index);
        setFormData({ ...formData, requirements: newRequirements });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('token');
            const jobData = {
                ...formData,
                requirements: formData.requirements.filter(req => req.trim() !== '')
            };

            if (id) {
                // Update existing job
                await axios.put(`http://localhost:5000/api/jobs/${id}`, jobData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert('✅ Job updated successfully!');
            } else {
                // Create new job
                await axios.post('http://localhost:5000/api/jobs', jobData, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert('✅ Job posted successfully!');
            }
            
            navigate('/admin/dashboard');
        } catch (error) {
            console.error('Error saving job:', error);
            alert(error.response?.data?.message || 'Failed to save job');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
                <h1 className="text-2xl font-bold mb-6">
                    {id ? '✏️ Edit Job' : '➕ Post New Job'}
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Title *
                            </label>
                            <input
                                type="text"
                                name="title"
                                required
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="e.g., Frontend Developer Intern"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Company Name *
                            </label>
                            <input
                                type="text"
                                name="company"
                                required
                                value={formData.company}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="e.g., Tech Solutions Inc"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Location *
                            </label>
                            <input
                                type="text"
                                name="location"
                                required
                                value={formData.location}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="e.g., Hyderabad, Remote"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Type *
                            </label>
                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                            >
                                <option value="full-time">Full Time</option>
                                <option value="part-time">Part Time</option>
                                <option value="internship">Internship</option>
                                <option value="contract">Contract</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Category *
                            </label>
                            <input
                                type="text"
                                name="category"
                                required
                                value={formData.category}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="e.g., Technology, Marketing"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Salary/Stipend (per month)
                            </label>
                            <div className="grid grid-cols-3 gap-4">
                                <input
                                    type="number"
                                    name="salary.min"
                                    value={formData.salary.min}
                                    onChange={handleChange}
                                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="Min"
                                />
                                <input
                                    type="number"
                                    name="salary.max"
                                    value={formData.salary.max}
                                    onChange={handleChange}
                                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="Max"
                                />
                                <select
                                    name="salary.currency"
                                    value={formData.salary.currency}
                                    onChange={handleChange}
                                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="INR">INR (₹)</option>
                                    <option value="USD">USD ($)</option>
                                </select>
                            </div>
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Job Description *
                            </label>
                            <textarea
                                name="description"
                                required
                                rows="6"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Describe the role, responsibilities, and ideal candidate..."
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Requirements
                            </label>
                            {formData.requirements.map((req, index) => (
                                <div key={index} className="flex mb-2">
                                    <input
                                        type="text"
                                        value={req}
                                        onChange={(e) => handleRequirementChange(index, e.target.value)}
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                        placeholder={`Requirement ${index + 1}`}
                                    />
                                    {formData.requirements.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeRequirement(index)}
                                            className="ml-2 px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={addRequirement}
                                className="mt-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                            >
                                + Add Requirement
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-end space-x-4">
                        <button
                            type="button"
                            onClick={() => navigate('/admin/dashboard')}
                            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : (id ? 'Update Job' : 'Post Job')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PostJob;