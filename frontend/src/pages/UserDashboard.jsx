import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [showFeedbackForm, setShowFeedbackForm] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: 'Technical'
    });

    const [feedbackData, setFeedbackData] = useState({
        rating: 5,
        comment: ''
    });

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const response = await api.get('/complaints');
            setComplaints(response.data.data);
            setLoading(false);
        } catch (error) {
            setError('Failed to fetch complaints');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await api.post('/complaints', formData);
            setSuccess('Complaint submitted successfully!');
            setFormData({ title: '', description: '', category: 'Technical' });
            setShowForm(false);
            fetchComplaints();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to submit complaint');
        }
    };

    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        try {
            await api.post('/feedback', {
                complaintId: selectedComplaint._id,
                rating: feedbackData.rating,
                comment: feedbackData.comment
            });
            setSuccess('Feedback submitted successfully!');
            setFeedbackData({ rating: 5, comment: '' });
            setShowFeedbackForm(false);
            setSelectedComplaint(null);
            fetchComplaints();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to submit feedback');
        }
    };

    const openFeedbackForm = (complaint) => {
        if (complaint.status !== 'CLOSED') {
            setError('Feedback can only be submitted for CLOSED complaints');
            return;
        }
        setSelectedComplaint(complaint);
        setShowFeedbackForm(true);
        setError('');
    };

    const getStatusClass = (status) => {
        return `status-badge status-${status.toLowerCase().replace('_', '-')}`;
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>Welcome, {user?.name}! 👋</h1>
                        <p className="text-secondary">Manage your complaints and track their status</p>
                    </div>
                    <button
                        className="btn btn-primary"
                        onClick={() => setShowForm(!showForm)}
                    >
                        {showForm ? 'Cancel' : '+ New Complaint'}
                    </button>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                {showForm && (
                    <div className="card form-card">
                        <h3 className="card-title">Submit New Complaint</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    placeholder="Brief description of your issue"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Category</label>
                                <select
                                    className="form-select"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                >
                                    <option value="Technical">Technical</option>
                                    <option value="Billing">Billing</option>
                                    <option value="Service">Service</option>
                                    <option value="Product">Product</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder="Provide detailed information about your complaint"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary">
                                Submit Complaint
                            </button>
                        </form>
                    </div>
                )}

                {showFeedbackForm && selectedComplaint && (
                    <div className="card form-card">
                        <h3 className="card-title">Submit Feedback</h3>
                        <p className="text-secondary mb-3">Complaint: {selectedComplaint.title}</p>
                        <form onSubmit={handleFeedbackSubmit}>
                            <div className="form-group">
                                <label className="form-label">Rating</label>
                                <div className="rating-input">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            className={`star-btn ${feedbackData.rating >= star ? 'active' : ''}`}
                                            onClick={() => setFeedbackData({ ...feedbackData, rating: star })}
                                        >
                                            ⭐
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Comment</label>
                                <textarea
                                    className="form-textarea"
                                    placeholder="Share your experience"
                                    value={feedbackData.comment}
                                    onChange={(e) => setFeedbackData({ ...feedbackData, comment: e.target.value })}
                                    required
                                ></textarea>
                            </div>

                            <div className="flex gap-2">
                                <button type="submit" className="btn btn-success">
                                    Submit Feedback
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => {
                                        setShowFeedbackForm(false);
                                        setSelectedComplaint(null);
                                        setFeedbackData({ rating: 5, comment: '' });
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="complaints-section">
                    <h2>My Complaints ({complaints.length})</h2>

                    {complaints.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📋</div>
                            <h3>No complaints yet</h3>
                            <p className="text-secondary">Click "New Complaint" to submit your first complaint</p>
                        </div>
                    ) : (
                        <div className="grid grid-2">
                            {complaints.map((complaint) => (
                                <div key={complaint._id} className="card complaint-card">
                                    <div className="complaint-header">
                                        <h3>{complaint.title}</h3>
                                        <span className={getStatusClass(complaint.status)}>
                                            {complaint.status.replace('_', ' ')}
                                        </span>
                                    </div>

                                    <div className="complaint-meta">
                                        <span className="category-badge">{complaint.category}</span>
                                        <span className="text-muted">
                                            {new Date(complaint.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <p className="complaint-description">{complaint.description}</p>

                                    {complaint.status === 'CLOSED' && (
                                        <button
                                            className="btn btn-success btn-sm mt-2"
                                            onClick={() => openFeedbackForm(complaint)}
                                        >
                                            Submit Feedback
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;
