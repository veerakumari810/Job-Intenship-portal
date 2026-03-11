const Job = require('../models/Job');

// ============= GET ALL JOBS =============
const getJobs = async (req, res) => {
    try {
        const { search, type, location, page = 1, limit = 10 } = req.query;
        
        let query = { isActive: true };

        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } },
                { company: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        if (type) {
            query.type = type;
        }

        if (location) {
            query.location = { $regex: location, $options: 'i' };
        }

        const jobs = await Job.find(query)
            .populate('postedBy', 'name email')
            .sort('-createdAt')
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Job.countDocuments(query);

        res.status(200).json({
            success: true,
            jobs,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ============= GET SINGLE JOB =============
const getJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate('postedBy', 'name email')
            .populate('applicants.user', 'name email profile');

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        res.status(200).json({
            success: true,
            job
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ============= CREATE JOB =============
const createJob = async (req, res) => {
    try {
        req.body.postedBy = req.user.id;
        const job = await Job.create(req.body);

        res.status(201).json({
            success: true,
            job
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ============= UPDATE JOB =============
const updateJob = async (req, res) => {
    try {
        let job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to update this job' });
        }

        job = await Job.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            job
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ============= DELETE JOB =============
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }

        if (job.postedBy.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this job' });
        }

        await job.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Job deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ============= APPLY FOR JOB WITH RESUME =============
const applyJob = async (req, res) => {
    try {
        console.log('?? Apply request received for job:', req.params.id);
        console.log('User ID:', req.user.id);
        
        const upload = require('../middleware/upload');

        // Use multer for file upload
        upload.single('resume')(req, res, async function(err) {
            if (err) {
                console.error('Upload error:', err);
                return res.status(400).json({ 
                    success: false,
                    message: 'Resume upload failed', 
                    error: err.message 
                });
            }

            // Check if resume was uploaded
            if (!req.file) {
                return res.status(400).json({ 
                    success: false,
                    message: 'Please upload your resume (PDF format)' 
                });
            }

            try {
                const job = await Job.findById(req.params.id);
                
                if (!job) {
                    return res.status(404).json({ 
                        success: false,
                        message: 'Job not found' 
                    });
                }

                // Check if already applied
                const alreadyApplied = job.applicants.find(
                    applicant => applicant.user && applicant.user.toString() === req.user.id
                );

                if (alreadyApplied) {
                    return res.status(400).json({ 
                        success: false,
                        message: 'Already applied for this job' 
                    });
                }

                // Create resume URL
                const baseUrl = `${req.protocol}://${req.get('host')}`;
                const resumeUrl = `${baseUrl}/uploads/resumes/${req.file.filename}`;

                // Add application with resume
                await Job.updateOne(
                    { _id: req.params.id },
                    { 
                        $push: { 
                            applicants: { 
                                user: req.user.id,
                                resume: resumeUrl,
                                resumeName: req.file.originalname,
                                status: 'pending',
                                appliedAt: new Date() 
                            } 
                        } 
                    }
                );
                
                console.log('? Application saved successfully with resume');
                console.log('Resume saved at:', resumeUrl);

                res.status(200).json({
                    success: true,
                    message: 'Application submitted successfully with resume',
                    resumeUrl: resumeUrl
                });

            } catch (dbError) {
                console.error('Database error:', dbError);
                res.status(500).json({ 
                    success: false,
                    message: 'Database error', 
                    error: dbError.message 
                });
            }
        });
    } catch (error) {
        console.error('?? Apply job error:', error);
        res.status(500).json({ 
            success: false,
            message: 'Server error', 
            error: error.message 
        });
    }
};

// ============= GET USER APPLICATIONS =============
const getUserApplications = async (req, res) => {
    try {
        console.log('?? Fetching applications for user:', req.user.id);
        
        const jobs = await Job.find({
            'applicants.user': req.user.id
        }).populate('postedBy', 'name email');
        
        console.log(`Found ${jobs.length} jobs with applications`);
        
        const applications = jobs.map(job => {
            const userApplication = job.applicants.find(
                app => app.user.toString() === req.user.id
            );
            return {
                _id: job._id,
                title: job.title,
                company: job.company,
                location: job.location,
                type: job.type,
                status: userApplication.status,
                appliedAt: userApplication.appliedAt,
                resume: userApplication.resume,
                resumeName: userApplication.resumeName
            };
        });

        res.status(200).json({
            success: true,
            applications
        });
    } catch (error) {
        console.error('?? Get applications error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// ============= EXPORT ALL FUNCTIONS =============
module.exports = {
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob,
    applyJob,
    getUserApplications
};
