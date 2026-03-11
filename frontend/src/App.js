import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Jobs from './pages/Jobs';
import JobDetails from './pages/JobDetails';
import MyApplications from './pages/MyApplications';
import AdminDashboard from './pages/AdminDashboard';
import PostJob from './pages/PostJob';

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="min-h-screen bg-gray-50">
                    <Navbar />
                    <Routes>
                        {/* 🏠 Public Routes - Anyone can access */}
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/jobs" element={<Jobs />} />
                        <Route path="/jobs/:id" element={<JobDetails />} />
                        
                        {/* 👤 Protected Routes - Only logged in users */}
                        <Route path="/my-applications" element={
                            <PrivateRoute>
                                <MyApplications />
                            </PrivateRoute>
                        } />
                        
                        {/* 👑 Admin Only Routes - Only admin can access */}
                        <Route path="/admin/dashboard" element={
                            <PrivateRoute adminOnly={true}>
                                <AdminDashboard />
                            </PrivateRoute>
                        } />
                        <Route path="/admin/post-job" element={
                            <PrivateRoute adminOnly={true}>
                                <PostJob />
                            </PrivateRoute>
                        } />
                        <Route path="/admin/edit-job/:id" element={
                            <PrivateRoute adminOnly={true}>
                                <PostJob />
                            </PrivateRoute>
                        } />
                        
                        {/* 404 Page - Optional: Add a not found route */}
                        <Route path="*" element={
                            <div className="text-center py-20">
                                <h1 className="text-4xl font-bold text-gray-800">404</h1>
                                <p className="text-gray-600 mt-2">Page not found</p>
                                <a href="/" className="text-indigo-600 hover:text-indigo-800 mt-4 inline-block">
                                    Go back home
                                </a>
                            </div>
                        } />
                    </Routes>
                    <Toaster position="top-right" />
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;