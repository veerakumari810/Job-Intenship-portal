import React, { useState } from 'react';
import axios from 'axios';
import { XMarkIcon, DocumentArrowUpIcon } from '@heroicons/react/24/outline';

const ApplyModal = ({ jobId, jobTitle, onClose, onApplySuccess }) => {
    const [resume, setResume] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');
    const [dragActive, setDragActive] = useState(false);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        validateAndSetFile(file);
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        const file = e.dataTransfer.files[0];
        validateAndSetFile(file);
    };

    const validateAndSetFile = (file) => {
        if (!file) {
            setError('Please select a file');
            return;
        }

        // Check file type
        if (file.type !== 'application/pdf') {
            setError('Only PDF files are allowed!');
            setResume(null);
            return;
        }

        // Check file size (5MB limit)
        if (file.size > 5 * 1024 * 1024) {
            setError('File size must be less than 5MB');
            setResume(null);
            return;
        }

        setResume(file);
        setError('');
    };

    const handleSubmit = async () => {
        if (!resume) {
            setError('Please select a resume file');
            return;
        }

        setUploading(true);
        const formData = new FormData();
        formData.append('resume', resume);

        try {
            const token = localStorage.getItem('token');
            const response = await axios.post(
                `http://localhost:5000/api/jobs/${jobId}/apply`,
                formData,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            if (response.data.success) {
                alert('✅ Application submitted successfully with resume!');
                onApplySuccess();
                onClose();
            } else {
                setError(response.data.message || 'Application failed');
            }
        } catch (error) {
            console.error('Apply error:', error);
            setError(error.response?.data?.message || 'Error applying for job');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">Apply for Job</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600"
                    >
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <p className="text-gray-600 mb-2">Job: <span className="font-semibold">{jobTitle}</span></p>
                    <p className="text-sm text-gray-500 mb-4">Please upload your resume (PDF only, max 5MB)</p>

                    {/* File Upload Area */}
                    <div
                        className={`border-2 border-dashed rounded-lg p-8 text-center ${
                            dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'
                        } ${resume ? 'bg-green-50 border-green-500' : ''}`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <DocumentArrowUpIcon className={`h-12 w-12 mx-auto mb-3 ${
                            resume ? 'text-green-500' : 'text-gray-400'
                        }`} />
                        
                        {resume ? (
                            <div>
                                <p className="text-green-600 font-medium">{resume.name}</p>
                                <p className="text-sm text-gray-500 mt-1">
                                    {(resume.size / 1024).toFixed(2)} KB
                                </p>
                                <button
                                    onClick={() => setResume(null)}
                                    className="mt-2 text-sm text-red-600 hover:text-red-800"
                                >
                                    Remove file
                                </button>
                            </div>
                        ) : (
                            <>
                                <p className="text-gray-600 mb-2">
                                    Drag and drop your resume here, or{' '}
                                    <button
                                        onClick={() => document.getElementById('resumeInput').click()}
                                        className="text-indigo-600 hover:text-indigo-800 font-medium"
                                    >
                                        browse
                                    </button>
                                </p>
                                <p className="text-xs text-gray-400">PDF only, max 5MB</p>
                            </>
                        )}

                        <input
                            id="resumeInput"
                            type="file"
                            accept=".pdf"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>

                    {/* Error Message */}
                    {error && (
                        <p className="mt-3 text-sm text-red-600 bg-red-50 p-2 rounded">
                            ⚠️ {error}
                        </p>
                    )}

                    {/* Action Buttons */}
                    <div className="mt-6 flex justify-end space-x-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                            disabled={uploading}
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={!resume || uploading}
                            className={`px-6 py-2 rounded-md text-white font-medium transition ${
                                !resume || uploading
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-600 hover:bg-indigo-700'
                            }`}
                        >
                            {uploading ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Uploading...
                                </span>
                            ) : (
                                'Submit Application'
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplyModal;