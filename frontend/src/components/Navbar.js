import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
    HomeIcon, 
    BriefcaseIcon, 
    DocumentTextIcon,
    ChartBarIcon,
    PlusCircleIcon,
    UserCircleIcon,
    ArrowRightOnRectangleIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo and Brand */}
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0 flex items-center space-x-2">
                            <BriefcaseIcon className="h-8 w-8 text-indigo-600" />
                            <h1 className="text-xl font-bold text-indigo-600">JobPortal</h1>
                        </Link>
                    </div>

                    {/* Navigation Links - Center */}
                    <div className="hidden sm:flex sm:items-center sm:space-x-4">
                        <Link 
                            to="/" 
                            className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium rounded-md hover:bg-indigo-50 transition-colors flex items-center"
                        >
                            <HomeIcon className="h-4 w-4 mr-1" />
                            Home
                        </Link>
                        
                        <Link 
                            to="/jobs" 
                            className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium rounded-md hover:bg-indigo-50 transition-colors flex items-center"
                        >
                            <BriefcaseIcon className="h-4 w-4 mr-1" />
                            Browse Jobs
                        </Link>

                        {isAuthenticated && !isAdmin && (
                            <Link 
                                to="/my-applications" 
                                className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium rounded-md hover:bg-indigo-50 transition-colors flex items-center"
                            >
                                <DocumentTextIcon className="h-4 w-4 mr-1" />
                                My Applications
                            </Link>
                        )}

                        {isAdmin && (
                            <>
                                <Link 
                                    to="/admin/dashboard" 
                                    className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium rounded-md hover:bg-indigo-50 transition-colors flex items-center"
                                >
                                    <ChartBarIcon className="h-4 w-4 mr-1" />
                                    Dashboard
                                </Link>
                                <Link 
                                    to="/admin/post-job" 
                                    className="text-gray-700 hover:text-indigo-600 px-3 py-2 text-sm font-medium rounded-md hover:bg-indigo-50 transition-colors flex items-center"
                                >
                                    <PlusCircleIcon className="h-4 w-4 mr-1" />
                                    Post Job
                                </Link>
                            </>
                        )}
                    </div>

                    {/* User Menu - Right Side */}
                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                {/* User Profile Dropdown */}
                                <div className="relative group">
                                    <button className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md hover:bg-indigo-50 transition-colors">
                                        <UserCircleIcon className="h-5 w-5" />
                                        <span className="text-sm font-medium">{user?.name}</span>
                                    </button>
                                    
                                    {/* Dropdown Menu */}
                                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block border border-gray-200">
                                        <div className="px-4 py-2 text-sm text-gray-700 border-b">
                                            <p className="font-semibold">{user?.name}</p>
                                            <p className="text-xs text-gray-500">{user?.email}</p>
                                            <p className="text-xs text-indigo-600 mt-1 capitalize">Role: {user?.role}</p>
                                        </div>
                                        {!isAdmin && (
                                            <Link 
                                                to="/my-applications" 
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50"
                                            >
                                                My Applications
                                            </Link>
                                        )}
                                        {isAdmin && (
                                            <>
                                                <Link 
                                                    to="/admin/dashboard" 
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50"
                                                >
                                                    Dashboard
                                                </Link>
                                                <Link 
                                                    to="/admin/post-job" 
                                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50"
                                                >
                                                    Post New Job
                                                </Link>
                                            </>
                                        )}
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center"
                                        >
                                            <ArrowRightOnRectangleIcon className="h-4 w-4 mr-2" />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-indigo-600 hover:text-indigo-700 px-3 py-2 text-sm font-medium border border-indigo-600 rounded-md hover:bg-indigo-50 transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Menu - For smaller screens */}
            <div className="sm:hidden border-t border-gray-200">
                <div className="flex justify-around py-2">
                    <Link to="/" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                        <HomeIcon className="h-5 w-5" />
                        <span>Home</span>
                    </Link>
                    <Link to="/jobs" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                        <BriefcaseIcon className="h-5 w-5" />
                        <span>Jobs</span>
                    </Link>
                    {isAuthenticated && !isAdmin && (
                        <Link to="/my-applications" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                            <DocumentTextIcon className="h-5 w-5" />
                            <span>My Apps</span>
                        </Link>
                    )}
                    {isAdmin && (
                        <>
                            <Link to="/admin/dashboard" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                                <ChartBarIcon className="h-5 w-5" />
                                <span>Dashboard</span>
                            </Link>
                            <Link to="/admin/post-job" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                                <PlusCircleIcon className="h-5 w-5" />
                                <span>Post</span>
                            </Link>
                        </>
                    )}
                    {!isAuthenticated && (
                        <>
                            <Link to="/login" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                                <span>Login</span>
                            </Link>
                            <Link to="/register" className="text-gray-600 hover:text-indigo-600 px-2 py-1 text-xs flex flex-col items-center">
                                <span>Register</span>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;