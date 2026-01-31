import express from 'express';
import { body } from 'express-validator';
import { createFeedback, getFeedbackByComplaint } from '../controllers/feedbackController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const feedbackValidation = [
    body('complaintId').notEmpty().withMessage('Complaint ID is required'),
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
    body('comment').trim().notEmpty().withMessage('Comment is required')
];

// Routes
router.post('/', protect, authorize('USER'), feedbackValidation, createFeedback);
router.get('/:complaintId', protect, getFeedbackByComplaint);

export default router;
