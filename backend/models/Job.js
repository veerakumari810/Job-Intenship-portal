const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide job title'],
        trim: true
    },
    company: {
        type: String,
        required: [true, 'Please provide company name']
    },
    location: {
        type: String,
        required: [true, 'Please provide location']
    },
    type: {
        type: String,
        enum: ['full-time', 'part-time', 'internship', 'contract'],
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: [true, 'Please provide job description']
    },
    requirements: [String],
    salary: {
        min: Number,
        max: Number,
        currency: {
            type: String,
            default: 'INR'
        }
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    applicants: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        resume: {
            type: String,
            required: true
        },
        resumeName: {
            type: String,
            required: true
        },
        status: {
            type: String,
            enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
            default: 'pending'
        },
        appliedAt: {
            type: Date,
            default: Date.now
        }
    }],
    deadline: Date,
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Job', jobSchema);
