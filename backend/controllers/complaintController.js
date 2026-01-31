import { validationResult } from 'express-validator';
import Complaint from '../models/Complaint.js';

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private (USER only)
export const createComplaint = async (req, res) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { title, description, category } = req.body;

        const complaint = await Complaint.create({
            userId: req.user._id,
            title,
            description,
            category
        });

        res.status(201).json({
            success: true,
            message: 'Complaint created successfully',
            data: complaint
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating complaint'
        });
    }
};

// @desc    Get all complaints (SUPPORT sees all, USER sees only their own)
// @route   GET /api/complaints
// @access  Private
export const getComplaints = async (req, res) => {
    try {
        let query = {};

        // If user is not SUPPORT, only show their complaints
        if (req.user.role !== 'SUPPORT') {
            query.userId = req.user._id;
        }

        const complaints = await Complaint.find(query)
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: complaints.length,
            data: complaints
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching complaints'
        });
    }
};

// @desc    Get single complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
export const getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id)
            .populate('userId', 'name email');

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        // Check if user is authorized to view this complaint
        if (req.user.role !== 'SUPPORT' && complaint.userId._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this complaint'
            });
        }

        res.status(200).json({
            success: true,
            data: complaint
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching complaint'
        });
    }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id
// @access  Private (SUPPORT only)
export const updateComplaintStatus = async (req, res) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { status } = req.body;

        const complaint = await Complaint.findById(req.params.id);

        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        complaint.status = status;
        complaint.updatedAt = Date.now();
        await complaint.save();

        res.status(200).json({
            success: true,
            message: 'Complaint status updated successfully',
            data: complaint
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating complaint'
        });
    }
};
