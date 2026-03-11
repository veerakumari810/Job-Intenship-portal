import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BriefcaseIcon, UserGroupIcon, ChartBarIcon } from '@heroicons/react/24/outline';

const Home = () => {
    const { isAuthenticated } = useAuth();

    const handleTrackClick = () => {
        if (isAuthenticated) {
            window.location.href = '/my-applications';
        } else {
            alert('Please login to track your applications');
            window.location.href = '/login';
        }
    };

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <div className="relative bg-indigo-800">
                <div className="absolute inset-0">
                    <img
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1184&q=80"
                        alt="Hero background"
                    />
                    <div className="absolute inset-0 bg-indigo-800 mix-blend-multiply" />
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Find Your Dream Job or Internship
                    </h1>
                    <p className="mt-6 text-xl text-indigo-100 max-w-3xl">
                        Connect with top employers and find the perfect opportunity to start or advance your career.
                    </p>
                    <div className="mt-10">
                        <Link
                            to="/jobs"
                            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-white hover:bg-indigo-50"
                        >
                            Browse Opportunities
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Features</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Everything you need to find the perfect job
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                            {/* Latest Jobs - Clickable */}
                            <Link to="/jobs" className="relative group cursor-pointer">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white group-hover:bg-indigo-600 transition-colors">
                                    <BriefcaseIcon className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    Latest Jobs
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500 group-hover:text-gray-700 transition-colors">
                                    Browse through hundreds of job listings from top companies.
                                </p>
                            </Link>

                            {/* Easy Apply - Clickable */}
                            <Link to="/jobs" className="relative group cursor-pointer">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white group-hover:bg-indigo-600 transition-colors">
                                    <UserGroupIcon className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    Easy Apply
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500 group-hover:text-gray-700 transition-colors">
                                    Apply to multiple jobs with just one click.
                                </p>
                            </Link>

                            {/* Track Applications - Clickable */}
                            <div 
                                onClick={handleTrackClick}
                                className="relative group cursor-pointer"
                            >
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white group-hover:bg-indigo-600 transition-colors">
                                    <ChartBarIcon className="h-6 w-6" aria-hidden="true" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                                    Track Applications
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500 group-hover:text-gray-700 transition-colors">
                                    Keep track of all your job applications in one place.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;