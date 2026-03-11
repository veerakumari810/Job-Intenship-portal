import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { 
    BriefcaseIcon, 
    MapPinIcon, 
    CalendarIcon, 
    CheckCircleIcon, 
    ClockIcon, 
    XCircleIcon,
    EyeIcon 
} from '@heroicons/react/24/outline';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                setError('Please login to view your applications');
                setLoading(false);
                return;
            }

            const res = await axios.get('http://localhost:5000/api/jobs/user/applications', {
                headers: { Authorization: `Bearer ${token}` }
            });
            
            console.log('Applications received:', res.data);
            
            if (res.data.success) {
                setApplications(res.data.applications || []);
            } else {
                setApplications([]);
            }
        } catch (error) {
            console.error('Fetch error:', error);
            setError('Failed to load applications. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        switch(status?.toLowerCase()) {
            case 'pending':
                return {
                    bg: 'bg-yellow-100',
                    text: 'text-yellow-800',
                    icon: <ClockIcon className="h-4 w-4 mr-1" />,
                    label: '⏳ Under Review'
                };
            case 'reviewed':
                return {
                    bg: 'bg-blue-100',
                    text: 'text-blue-800',
                    icon: <EyeIcon className="h-4 w-4 mr-1" />,
                    label: '📄 Reviewed'
                };
            case 'shortlisted':
                return {
                    bg: 'bg-green-100',
                    text: 'text-green-800',
                    icon: <CheckCircleIcon className="h-4 w-4 mr-1" />,
                    label: '✅ Shortlisted'
                };
            case 'rejected':
                return {
                    bg: 'bg-red-100',
                    text: 'text-red-800',
                    icon: <XCircleIcon className="h-4 w-4 mr-1" />,
                    label: '❌ Not Selected'
                };
            default:
                return {
                    bg: 'bg-gray-100',
                    text: 'text-gray-800',
                    icon: <ClockIcon className="h-4 w-4 mr-1" />,
                    label: '⏳ Applied'
                };
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-lg mb-8 p-8 text-white">
                <h1 className="text-3xl font-bold mb-2">🎓 My Applications</h1>
                <p className="text-lg opacity-90">Track your internship and job applications status</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-indigo-600">{applications.length}</div>
                    <div className="text-gray-600">Total Applied</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-yellow-600">
                        {applications.filter(a => a.status === 'pending').length}
                    </div>
                    <div className="text-gray-600">Under Review</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-green-600">
                        {applications.filter(a => a.status === 'shortlisted').length}
                    </div>
                    <div className="text-gray-600">Shortlisted</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-blue-600">
                        {applications.filter(a => a.status === 'reviewed').length}
                    </div>
                    <div className="text-gray-600">Reviewed</div>
                </div>
            </div>

            {/* Applications List */}
            {applications.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <BriefcaseIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
                    <p className="text-gray-500 text-lg mb-2">No applications yet</p>
                    <p className="text-gray-400 mb-4">Start your career journey by applying to internships and jobs</p>
                    <Link 
                        to="/jobs" 
                        className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700 transition-colors"
                    >
                        Browse Opportunities
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {applications.map((app) => {
                        const status = getStatusBadge(app.status);
                        return (
                            <div key={app._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                                        {/* Job Details */}
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <h2 className="text-xl font-semibold text-gray-900">
                                                    <Link to={`/jobs/${app._id}`} className="hover:text-indigo-600">
                                                        {app.title}
                                                    </Link>
                                                </h2>
                                                <span className={`ml-4 px-3 py-1 rounded-full text-sm font-medium inline-flex items-center ${status.bg} ${status.text}`}>
                                                    {status.icon}
                                                    {status.label}
                                                </span>
                                            </div>
                                            
                                            <p className="text-lg text-indigo-600 font-medium mb-2">{app.company}</p>
                                            
                                            <div className="space-y-2 mt-4">
                                                <div className="flex items-center text-gray-600">
                                                    <MapPinIcon className="h-5 w-5 mr-2" />
                                                    <span>{app.location}</span>
                                                </div>
                                                <div className="flex items-center text-gray-600">
                                                    <BriefcaseIcon className="h-5 w-5 mr-2" />
                                                    <span>{app.type}</span>
                                                </div>
                                                <div className="flex items-center text-gray-600">
                                                    <CalendarIcon className="h-5 w-5 mr-2" />
                                                    <span>Applied on: {formatDate(app.appliedAt)}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="mt-4 md:mt-0 md:ml-6 flex flex-col space-y-2">
                                            <Link
                                                to={`/jobs/${app._id}`}
                                                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors text-center"
                                            >
                                                View Job Details
                                            </Link>
                                            {app.status === 'shortlisted' && (
                                                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors">
                                                    Schedule Interview
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    {/* Progress Bar for Application Status */}
                                    <div className="mt-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-medium text-gray-700">Application Progress</span>
                                            <span className="text-sm text-gray-500">
                                                {app.status === 'pending' && 'Step 1/4'}
                                                {app.status === 'reviewed' && 'Step 2/4'}
                                                {app.status === 'shortlisted' && 'Step 3/4'}
                                                {app.status === 'rejected' && 'Completed'}
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div 
                                                className={`h-2 rounded-full transition-all duration-500 ${
                                                    app.status === 'pending' ? 'w-1/4 bg-yellow-500' :
                                                    app.status === 'reviewed' ? 'w-2/4 bg-blue-500' :
                                                    app.status === 'shortlisted' ? 'w-3/4 bg-green-500' :
                                                    app.status === 'rejected' ? 'w-full bg-red-500' : 'w-0'
                                                }`}
                                            />
                                        </div>
                                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                                            <span>Applied</span>
                                            <span>Reviewed</span>
                                            <span>Shortlisted</span>
                                            <span>Decision</span>
                                        </div>
                                    </div>

                                    {/* Timeline for updates (optional) */}
                                    {app.status === 'shortlisted' && (
                                        <div className="mt-4 p-4 bg-green-50 rounded-lg">
                                            <p className="text-green-700 flex items-center">
                                                <CheckCircleIcon className="h-5 w-5 mr-2" />
                                                Congratulations! You've been shortlisted. Check your email for interview details.
                                            </p>
                                        </div>
                                    )}
                                    
                                    {app.status === 'rejected' && (
                                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                                            <p className="text-gray-600">
                                                Don't worry! Keep applying to other opportunities. Every rejection is a step closer to success.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default MyApplications;