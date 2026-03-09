import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MapPinIcon, BriefcaseIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState({});
    const { isAuthenticated, user } = useAuth();

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/jobs');
            setJobs(res.data.jobs || []);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleApply = async (jobId) => {
        if (!isAuthenticated) {
            alert('Please login to apply for jobs');
            return;
        }

        setApplying(prev => ({ ...prev, [jobId]: true }));
        
        try {
            const token = localStorage.getItem('token');
            await axios.post(
                `http://localhost:5000/api/jobs/${jobId}/apply`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('✅ Application submitted successfully!');
            
            // Update job status to show applied
            setJobs(prevJobs => 
                prevJobs.map(job => 
                    job._id === jobId 
                        ? { ...job, applied: true } 
                        : job
                )
            );
        } catch (error) {
            alert(error.response?.data?.message || 'Error applying for job');
        } finally {
            setApplying(prev => ({ ...prev, [jobId]: false }));
        }
    };

    // Function to add more jobs (for demo purposes)
    const addMoreJobs = async () => {
        // This is just for frontend demo - in real app, admin should add via backend
        const moreJobs = [
            {
                _id: 'job3',
                title: 'Backend Developer',
                company: 'CloudTech Solutions',
                location: 'Pune',
                type: 'full-time',
                category: 'Technology',
                description: 'Looking for an experienced backend developer with Node.js and Python skills',
                requirements: ['Node.js', 'Python', 'MongoDB', 'AWS'],
                salary: { min: 800000, max: 1500000, currency: 'INR' },
                isActive: true,
                createdAt: new Date()
            },
            {
                _id: 'job4',
                title: 'UI/UX Designer',
                company: 'Creative Designs Studio',
                location: 'Bangalore',
                type: 'full-time',
                category: 'Design',
                description: 'Seeking a creative UI/UX designer for web and mobile applications',
                requirements: ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping'],
                salary: { min: 500000, max: 900000, currency: 'INR' },
                isActive: true,
                createdAt: new Date()
            },
            {
                _id: 'job5',
                title: 'Data Science Intern',
                company: 'Analytics Hub',
                location: 'Hyderabad',
                type: 'internship',
                category: 'Data Science',
                description: 'Great internship opportunity for data science enthusiasts',
                requirements: ['Python', 'SQL', 'Machine Learning', 'Statistics'],
                salary: { min: 20000, max: 35000, currency: 'INR' },
                isActive: true,
                createdAt: new Date()
            },
            {
                _id: 'job6',
                title: 'DevOps Engineer',
                company: 'InfraCloud',
                location: 'Chennai',
                type: 'full-time',
                category: 'Technology',
                description: 'Looking for a DevOps engineer with CI/CD and cloud experience',
                requirements: ['Docker', 'Kubernetes', 'Jenkins', 'AWS'],
                salary: { min: 900000, max: 1600000, currency: 'INR' },
                isActive: true,
                createdAt: new Date()
            },
            {
                _id: 'job7',
                title: 'Marketing Manager',
                company: 'BrandElevate',
                location: 'Mumbai',
                type: 'full-time',
                category: 'Marketing',
                description: 'Experienced marketing manager for brand strategy and digital marketing',
                requirements: ['Digital Marketing', 'SEO', 'Content Strategy', 'Team Leadership'],
                salary: { min: 700000, max: 1200000, currency: 'INR' },
                isActive: true,
                createdAt: new Date()
            }
        ];

        setJobs(prevJobs => [...prevJobs, ...moreJobs]);
    };

    const getSalaryText = (salary) => {
        if (!salary || !salary.min) return 'Salary not specified';
        const currency = salary.currency || 'INR';
        if (salary.max) {
            return `${currency} ${salary.min.toLocaleString()} - ${salary.max.toLocaleString()}`;
        }
        return `${currency} ${salary.min.toLocaleString()}`;
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header with Add Jobs Button (for demo) */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Available Jobs</h1>
                <button
                    onClick={addMoreJobs}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 flex items-center"
                >
                    <span className="mr-2">+</span> Load More Jobs
                </button>
            </div>

            {/* Jobs Grid */}
            {jobs.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                    <p className="text-gray-500 text-lg">No jobs available at the moment</p>
                    <p className="text-gray-400 mt-2">Check back later for new opportunities</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {jobs.map(job => (
                        <div key={job._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="p-6">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h2>
                                        <p className="text-lg text-indigo-600 font-medium mb-2">{job.company}</p>
                                    </div>
                                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                                        {job.type}
                                    </span>
                                </div>

                                <div className="space-y-2 mt-4">
                                    <div className="flex items-center text-gray-600">
                                        <MapPinIcon className="h-5 w-5 mr-2" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <BriefcaseIcon className="h-5 w-5 mr-2" />
                                        <span>{job.category}</span>
                                    </div>
                                    <div className="flex items-center text-gray-600">
                                        <CurrencyDollarIcon className="h-5 w-5 mr-2" />
                                        <span>{getSalaryText(job.salary)}</span>
                                    </div>
                                </div>

                                <p className="mt-4 text-gray-600 line-clamp-2">{job.description}</p>

                                {job.requirements && (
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
                                        onClick={() => handleApply(job._id)}
                                        disabled={applying[job._id] || job.applied}
                                        className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${
                                            job.applied
                                                ? 'bg-green-100 text-green-700 cursor-default'
                                                : applying[job._id]
                                                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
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
        </div>
    );
};

export default Jobs;