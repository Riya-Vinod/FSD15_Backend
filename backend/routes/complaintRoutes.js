import express from 'express';
import { body } from 'express-validator';
import {
    createComplaint,
    getComplaints,
    getComplaintById,
    updateComplaintStatus
} from '../controllers/complaintController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Validation rules
const createComplaintValidation = [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').isIn(['Technical', 'Billing', 'Service', 'Product', 'Other']).withMessage('Invalid category')
];

const updateStatusValidation = [
    body('status').isIn(['OPEN', 'IN_PROGRESS', 'CLOSED']).withMessage('Invalid status')
];

// Routes
router.post('/', protect, authorize('USER'), createComplaintValidation, createComplaint);
router.get('/', protect, getComplaints);
router.get('/:id', protect, getComplaintById);
router.put('/:id', protect, authorize('SUPPORT'), updateStatusValidation, updateComplaintStatus);

export default router;
