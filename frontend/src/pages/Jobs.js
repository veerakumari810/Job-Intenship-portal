import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { 
    MapPinIcon, 
    BriefcaseIcon, 
    CurrencyDollarIcon, 
    MagnifyingGlassIcon, 
    AcademicCapIcon 
} from '@heroicons/react/24/outline';
import ApplyModal from '../components/ApplyModal';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState({});
    const [filters, setFilters] = useState({
        search: '',
        type: '',
        location: ''
    });
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        fetchJobs();
    }, [filters.search, filters.type, filters.location]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams({
                ...(filters.search && { search: filters.search }),
                ...(filters.type && { type: filters.type }),
                ...(filters.location && { location: filters.location })
            });

            const res = await axios.get(`http://localhost:5000/api/jobs?${params}`);
            setJobs(res.data.jobs || []);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const clearFilters = () => {
        setFilters({ search: '', type: '', location: '' });
    };

    const showOnlyInternships = () => {
        setFilters(prev => ({ ...prev, type: 'internship' }));
    };

    const handleApplyClick = (job) => {
        if (!isAuthenticated) {
            alert('Please login to apply for jobs');
            return;
        }
        setSelectedJob(job);
        setShowApplyModal(true);
    };

    const handleApplySuccess = (jobId) => {
        // Update job to show applied status
        setJobs(prevJobs => 
            prevJobs.map(job => 
                job._id === jobId 
                    ? { ...job, applied: true } 
                    : job
            )
        );
    };

    const getSalaryText = (salary) => {
        if (!salary || !salary.min) return 'Stipend not specified';
        const currency = salary.currency || 'INR';
        if (salary.max) {
            return `💰 ₹${salary.min.toLocaleString()} - ₹${salary.max.toLocaleString()}/month`;
        }
        return `💰 ₹${salary.min.toLocaleString()}/month`;
    };

    const getTypeBadge = (type) => {
        switch(type) {
            case 'internship':
                return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium flex items-center">
                    <AcademicCapIcon className="h-4 w-4 mr-1" /> Internship
                </span>;
            case 'full-time':
                return <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">💼 Full Time</span>;
            case 'part-time':
                return <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">⏰ Part Time</span>;
            case 'contract':
                return <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">📝 Contract</span>;
            default:
                return <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">{type}</span>;
        }
    };

    if (loading && jobs.length === 0) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Hero Section for Students */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg shadow-lg mb-8 p-8 text-white">
                <h1 className="text-3xl font-bold mb-2">🎓 Student Opportunities</h1>
                <p className="text-lg opacity-90">Find the best internships and jobs for students. Start your career journey today!</p>
            </div>

            {/* Search and Filter Section */}
            <div className="bg-white p-6 rounded-lg shadow mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-700">Search Opportunities</h2>
                    <button
                        onClick={showOnlyInternships}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center"
                    >
                        <AcademicCapIcon className="h-5 w-5 mr-2" />
                        🎓 View All Internships
                    </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search Input */}
                    <div className="relative col-span-1 md:col-span-2">
                        <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            name="search"
                            placeholder="Search by title, company, or skills..."
                            value={filters.search}
                            onChange={handleFilterChange}
                            className="pl-10 w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        />
                    </div>

                    {/* Type Filter */}
                    <select
                        name="type"
                        value={filters.type}
                        onChange={handleFilterChange}
                        className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">All Opportunities</option>
                        <option value="internship" className="font-bold text-blue-600">🎓 Internships</option>
                        <option value="full-time">💼 Full Time Jobs</option>
                        <option value="part-time">⏰ Part Time</option>
                        <option value="contract">📝 Contract</option>
                    </select>

                    {/* Location Filter */}
                    <input
                        type="text"
                        name="location"
                        placeholder="Location (e.g., Hyderabad, Remote)..."
                        value={filters.location}
                        onChange={handleFilterChange}
                        className="px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />

                    {/* Clear Filters Button */}
                    <div className="md:col-span-4 flex justify-end">
                        <button
                            onClick={clearFilters}
                            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                        >
                            Clear Filters
                        </button>
                    </div>
                </div>

                {/* Active Filters Display */}
                {(filters.search || filters.type || filters.location) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        <span className="text-sm text-gray-500">Active filters:</span>
                        {filters.search && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                Search: {filters.search}
                            </span>
                        )}
                        {filters.type && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                Type: {filters.type === 'internship' ? '🎓 Internship' : filters.type}
                            </span>
                        )}
                        {filters.location && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                                Location: {filters.location}
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-blue-600">{jobs.length}</div>
                    <div className="text-gray-600">Total Opportunities</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-blue-600">
                        {jobs.filter(job => job.type === 'internship').length}
                    </div>
                    <div className="text-gray-600">Internships</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow text-center">
                    <div className="text-2xl font-bold text-blue-600">
                        {jobs.filter(job => job.location === 'Remote').length}
                    </div>
                    <div className="text-gray-600">Remote Jobs</div>
                </div>
            </div>

            {/* Jobs Count */}
            <div className="mb-4">
                <p className="text-gray-600">
                    Found <span className="font-bold text-blue-600">{jobs.length}</span> {jobs.length === 1 ? 'opportunity' : 'opportunities'} for you
                </p>
            </div>

            {/* Jobs Grid */}
            {jobs.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <p className="text-gray-500 text-lg">No opportunities match your search criteria</p>
                    <button
                        onClick={clearFilters}
                        className="mt-4 text-blue-600 hover:text-blue-800"
                    >
                        Clear all filters
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {jobs.map(job => (
                        <div key={job._id} className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border-l-4 ${job.type === 'internship' ? 'border-blue-500' : 'border-indigo-500'}`}>
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h2>
                                        <p className="text-lg text-blue-600 font-medium mb-2">{job.company}</p>
                                    </div>
                                    {getTypeBadge(job.type)}
                                </div>

                                <div className="space-y-2 mt-4">
                                    <div className="flex items-center text-gray-600">
                                        <MapPinIcon className="h-5 w-5 mr-2" />
                                        <span>{job.location}</span>
                                        {job.location === 'Remote' && (
                                            <span className="ml-2 px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs">
                                                🏠 Work from Home
                                            </span>
                                        )}
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <BriefcaseIcon className="h-5 w-5 mr-2" />
                                        <span>{job.category}</span>
                                    </div>
                                    <div className="flex items-center text-blue-600 font-medium">
                                        <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                                        <span>{getSalaryText(job.salary)}</span>
                                    </div>
                                </div>

                                <p className="mt-4 text-gray-600 line-clamp-2">{job.description}</p>

                                {job.requirements && job.requirements.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-sm font-medium text-gray-700 mb-2">Requirements:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {job.requirements.slice(0, 3).map((req, index) => (
                                                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs">
                                                    {req}
                                                </span>
                                            ))}
                                            {job.requirements.length > 3 && (
                                                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-md text-xs">
                                                    +{job.requirements.length - 3} more
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                )}

                                <div className="mt-6 flex justify-between items-center">
                                    <span className="text-sm text-gray-400">
                                        Posted {new Date(job.createdAt).toLocaleDateString()}
                                    </span>
                                    <button
                                        onClick={() => handleApplyClick(job)}
                                        disabled={applying[job._id] || job.applied}
                                        className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                                            job.applied
                                                ? 'bg-green-100 text-green-700 cursor-default'
                                                : applying[job._id]
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                                : job.type === 'internship'
                                                ? 'bg-blue-600 text-white hover:bg-blue-700'
                                                : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                        }`}
                                    >
                                        {job.applied 
                                            ? '✓ Applied' 
                                            : applying[job._id] 
                                            ? 'Applying...' 
                                            : 'Apply Now'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Apply Modal */}
            {showApplyModal && selectedJob && (
                <ApplyModal
                    jobId={selectedJob._id}
                    jobTitle={selectedJob.title}
                    onClose={() => {
                        setShowApplyModal(false);
                        setSelectedJob(null);
                    }}
                    onApplySuccess={() => handleApplySuccess(selectedJob._id)}
                />
            )}
        </div>
    );
};

export default Jobs;