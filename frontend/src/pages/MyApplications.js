import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/jobs/user/applications', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                console.log('Data received:', res.data);
                setApplications(res.data.applications || []);
            } catch (error) {
                console.error('Fetch error:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">My Applications</h1>
            {applications.length === 0 ? (
                <p>No applications yet</p>
            ) : (
                applications.map(app => (
                    <div key={app._id} className="border p-4 mb-2 rounded">
                        <h2 className="font-bold">{app.title}</h2>
                        <p>{app.company}</p>
                        <p>Status: {app.status}</p>
                        <p>Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                    </div>
                ))
            )}
        </div>
    );
};

export default MyApplications;