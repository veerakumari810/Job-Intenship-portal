import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    BriefcaseIcon, 
    UserGroupIcon, 
    DocumentTextIcon,
    ChartBarIcon,
    PencilIcon,
    TrashIcon,
    EyeIcon,
    PlusIcon
} from '@heroicons/react/24/outline';

const AdminDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('dashboard');
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/jobs', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setJobs(res.data.jobs || []);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteJob = async (jobId) => {
        if (window.confirm('Are you sure you want to delete this job?')) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/jobs/${jobId}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                alert('✅ Job deleted successfully');
                fetchJobs();
            } catch (error) {
                console.error('Error deleting job:', error);
                alert('Failed to delete job');
            }
        }
    };

    const updateApplicationStatus = async (jobId, applicantId, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            // You need to create this API endpoint
            await axios.put(
                `http://localhost:5000/api/jobs/${jobId}/applicant/${applicantId}`,
                { status: newStatus },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('✅ Status updated successfully');
            fetchJobs();
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status');
        }
    };

    const getStats = () => {
        const totalJobs = jobs.length;
        const totalApplications = jobs.reduce((acc, job) => acc + (job.applicants?.length || 0), 0);
        const activeJobs = jobs.filter(job => job.isActive).length;
        const internships = jobs.filter(job => job.type === 'internship').length;
        const pendingApplications = jobs.reduce((acc, job) => 
            acc + (job.applicants?.filter(a => a.status === 'pending').length || 0), 0
        );
        
        return { totalJobs, totalApplications, activeJobs, internships, pendingApplications };
    };

    const stats = getStats();

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg shadow-lg mb-8 p-8 text-white">
                <h1 className="text-3xl font-bold mb-2">👑 Admin Dashboard</h1>
                <p className="text-lg opacity-90">Welcome back, {user?.name}! Manage jobs, applications, and users</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Total Jobs</p>
                            <p className="text-3xl font-bold text-indigo-600">{stats.totalJobs}</p>
                        </div>
                        <BriefcaseIcon className="h-10 w-10 text-indigo-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Applications</p>
                            <p className="text-3xl font-bold text-green-600">{stats.totalApplications}</p>
                        </div>
                        <DocumentTextIcon className="h-10 w-10 text-green-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Pending</p>
                            <p className="text-3xl font-bold text-yellow-600">{stats.pendingApplications}</p>
                        </div>
                        <ChartBarIcon className="h-10 w-10 text-yellow-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Active Jobs</p>
                            <p className="text-3xl font-bold text-blue-600">{stats.activeJobs}</p>
                        </div>
                        <EyeIcon className="h-10 w-10 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 text-sm">Internships</p>
                            <p className="text-3xl font-bold text-purple-600">{stats.internships}</p>
                        </div>
                        <UserGroupIcon className="h-10 w-10 text-purple-500" />
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-lg shadow mb-8">
                <h2 className="text-xl font-semibold mb-4">⚡ Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <Link
                        to="/admin/post-job"
                        className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition flex items-center"
                    >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Post New Job
                    </Link>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="border-b border-gray-200">
                    <nav className="flex -mb-px">
                        <button
                            onClick={() => setActiveTab('dashboard')}
                            className={`py-4 px-6 text-sm font-medium ${
                                activeTab === 'dashboard'
                                    ? 'border-b-2 border-indigo-500 text-indigo-600'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Dashboard
                        </button>
                        <button
                            onClick={() => setActiveTab('jobs')}
                            className={`py-4 px-6 text-sm font-medium ${
                                activeTab === 'jobs'
                                    ? 'border-b-2 border-indigo-500 text-indigo-600'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Manage Jobs
                        </button>
                        <button
                            onClick={() => setActiveTab('applications')}
                            className={`py-4 px-6 text-sm font-medium ${
                                activeTab === 'applications'
                                    ? 'border-b-2 border-indigo-500 text-indigo-600'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            View All Applicants
                        </button>
                    </nav>
                </div>

                <div className="p-6">
                    {/* Dashboard Tab */}
                    {activeTab === 'dashboard' && (
                        <div>
                            <h3 className="text-lg font-semibold mb-4">📊 Dashboard Overview</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gray-50 p-6 rounded-lg">
                                    <h4 className="font-medium mb-4">Recent Jobs</h4>
                                    {jobs.slice(0, 5).map(job => (
                                        <div key={job._id} className="border-b last:border-0 py-3">
                                            <div className="flex justify-between">
                                                <div>
                                                    <p className="font-medium">{job.title}</p>
                                                    <p className="text-sm text-gray-600">{job.company}</p>
                                                </div>
                                                <span className="text-sm text-gray-500">
                                                    {job.applicants?.length || 0} applicants
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-gray-50 p-6 rounded-lg">
                                    <h4 className="font-medium mb-4">Quick Stats</h4>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span>Total Jobs Posted:</span>
                                            <span className="font-bold">{stats.totalJobs}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Total Applications:</span>
                                            <span className="font-bold">{stats.totalApplications}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Active Jobs:</span>
                                            <span className="font-bold">{stats.activeJobs}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Internships:</span>
                                            <span className="font-bold">{stats.internships}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Manage Jobs Tab */}
                    {activeTab === 'jobs' && (
                        <div>
                            <h3 className="text-lg font-semibold mb-4">📋 Manage Jobs</h3>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicants</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {jobs.map(job => (
                                            <tr key={job._id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4">{job.title}</td>
                                                <td className="px-6 py-4">{job.company}</td>
                                                <td className="px-6 py-4">{job.location}</td>
                                                <td className="px-6 py-4">
                                                    <span className="px-2 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs">
                                                        {job.type}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">{job.applicants?.length || 0}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs ${
                                                        job.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                    }`}>
                                                        {job.isActive ? 'Active' : 'Inactive'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex space-x-2">
                                                        <Link
                                                            to={`/admin/edit-job/${job._id}`}
                                                            className="text-blue-600 hover:text-blue-800"
                                                        >
                                                            <PencilIcon className="h-5 w-5" />
                                                        </Link>
                                                        <button
                                                            onClick={() => handleDeleteJob(job._id)}
                                                            className="text-red-600 hover:text-red-800"
                                                        >
                                                            <TrashIcon className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* View All Applicants Tab */}
                    {activeTab === 'applications' && (
                        <div>
                            <h3 className="text-lg font-semibold mb-4">👥 All Applicants</h3>
                            {jobs.filter(job => job.applicants?.length > 0).length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No applications yet</p>
                            ) : (
                                jobs.filter(job => job.applicants?.length > 0).map(job => (
                                    <div key={job._id} className="mb-6 border rounded-lg p-4">
                                        <h4 className="font-semibold text-lg mb-2">
                                            {job.title} at {job.company}
                                        </h4>
                                        <div className="space-y-3">
                                            {job.applicants?.map((applicant, index) => (
                                                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                                                    <div>
                                                        <p className="font-medium">User ID: {applicant.user}</p>
                                                        <p className="text-sm text-gray-600">
                                                            Applied: {new Date(applicant.appliedAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                    <select
                                                        value={applicant.status}
                                                        onChange={(e) => updateApplicationStatus(job._id, applicant.user, e.target.value)}
                                                        className="px-3 py-1 border rounded-md text-sm"
                                                    >
                                                        <option value="pending">⏳ Pending</option>
                                                        <option value="reviewed">📄 Reviewed</option>
                                                        <option value="shortlisted">✅ Shortlisted</option>
                                                        <option value="rejected">❌ Rejected</option>
                                                    </select>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;