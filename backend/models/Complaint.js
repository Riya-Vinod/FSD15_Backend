import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    description: {
        type: String,
        required: [true, 'Please provide a description'],
        trim: true
    },
    category: {
        type: String,
        required: [true, 'Please select a category'],
        enum: ['Technical', 'Billing', 'Service', 'Product', 'Other']
    },
    status: {
        type: String,
        enum: ['OPEN', 'IN_PROGRESS', 'CLOSED'],
        default: 'OPEN'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt timestamp before saving
complaintSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

const Complaint = mongoose.model('Complaint', complaintSchema);

export default Complaint;
