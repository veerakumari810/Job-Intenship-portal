import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/jobs?all=true', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setJobs(res.data.jobs);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (jobId) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/jobs/${jobId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Job deleted successfully');
                fetchJobs();
            } catch (error) {
                toast.error('Error deleting job');
            }
        }
    };

    const handleToggleStatus = async (jobId, currentStatus) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5000/api/jobs/${jobId}`, 
                { isActive: !currentStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success(`Job ${currentStatus ? 'deactivated' : 'activated'} successfully`);
            fetchJobs();
        } catch (error) {
            toast.error('Error updating job status');
        }
    };

    if (loading) {
        return <div className="text-center py-12">Loading...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <Link
                    to="/admin/post-job"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                >
                    Post New Job
                </Link>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {jobs.map(job => (
                        <li key={job._id} className="px-6 py-4">
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <h3 className="text-lg font-medium text-gray-900">{job.title}</h3>
                                    <p className="text-sm text-gray-600">{job.company} • {job.location}</p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Applicants: {job.applicants?.length || 0} • 
                                        Posted: {new Date(job.createdAt).toLocaleDateString()}
                                    </p>
                                    <span className={`inline-flex mt-2 px-2 py-1 text-xs font-medium rounded-full ${
                                        job.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                        {job.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                <div className="flex space-x-2">
                                    <button
                                        onClick={() => handleToggleStatus(job._id, job.isActive)}
                                        className={`px-3 py-1 rounded-md text-sm font-medium ${
                                            job.isActive 
                                                ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                                                : 'bg-green-100 text-green-800 hover:bg-green-200'
                                        }`}
                                    >
                                        {job.isActive ? 'Deactivate' : 'Activate'}
                                    </button>
                                    <Link
                                        to={`/admin/edit-job/${job._id}`}
                                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm font-medium hover:bg-blue-200"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(job._id)}
                                        className="px-3 py-1 bg-red-100 text-red-800 rounded-md text-sm font-medium hover:bg-red-200"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AdminDashboard;