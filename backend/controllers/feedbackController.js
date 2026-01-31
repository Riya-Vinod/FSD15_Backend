import { validationResult } from 'express-validator';
import Feedback from '../models/Feedback.js';
import Complaint from '../models/Complaint.js';

// @desc    Create feedback for a complaint
// @route   POST /api/feedback
// @access  Private (USER only)
export const createFeedback = async (req, res) => {
    try {
        // Validate request
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        const { complaintId, rating, comment } = req.body;

        // Check if complaint exists
        const complaint = await Complaint.findById(complaintId);
        if (!complaint) {
            return res.status(404).json({
                success: false,
                message: 'Complaint not found'
            });
        }

        // Check if user owns the complaint
        if (complaint.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: 'You can only provide feedback for your own complaints'
            });
        }

        // CRITICAL BUSINESS RULE: Check if complaint is CLOSED
        if (complaint.status !== 'CLOSED') {
            return res.status(400).json({
                success: false,
                message: 'Feedback can only be submitted for CLOSED complaints'
            });
        }

        // Check if feedback already exists
        const existingFeedback = await Feedback.findOne({ complaintId });
        if (existingFeedback) {
            return res.status(400).json({
                success: false,
                message: 'Feedback already submitted for this complaint'
            });
        }

        // Create feedback
        const feedback = await Feedback.create({
            complaintId,
            userId: req.user._id,
            rating,
            comment
        });

        res.status(201).json({
            success: true,
            message: 'Feedback submitted successfully',
            data: feedback
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while submitting feedback'
        });
    }
};

// @desc    Get feedback for a complaint
// @route   GET /api/feedback/:complaintId
// @access  Private
export const getFeedbackByComplaint = async (req, res) => {
    try {
        const feedback = await Feedback.findOne({ complaintId: req.params.complaintId })
            .populate('userId', 'name email')
            .populate('complaintId', 'title status');

        if (!feedback) {
            return res.status(404).json({
                success: false,
                message: 'No feedback found for this complaint'
            });
        }

        res.status(200).json({
            success: true,
            data: feedback
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching feedback'
        });
    }
};
