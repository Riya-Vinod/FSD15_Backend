import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import './Dashboard.css';

const SupportDashboard = () => {
    const { user } = useContext(AuthContext);
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [filter, setFilter] = useState('ALL');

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

    const updateStatus = async (complaintId, newStatus) => {
        setError('');
        setSuccess('');

        try {
            await api.put(`/complaints/${complaintId}`, { status: newStatus });
            setSuccess('Complaint status updated successfully!');
            fetchComplaints();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update status');
        }
    };

    const getStatusClass = (status) => {
        return `status-badge status-${status.toLowerCase().replace('_', '-')}`;
    };

    const filteredComplaints = complaints.filter(complaint => {
        if (filter === 'ALL') return true;
        return complaint.status === filter;
    });

    const stats = {
        total: complaints.length,
        open: complaints.filter(c => c.status === 'OPEN').length,
        inProgress: complaints.filter(c => c.status === 'IN_PROGRESS').length,
        closed: complaints.filter(c => c.status === 'CLOSED').length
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
                        <h1>Support Dashboard 🎯</h1>
                        <p className="text-secondary">Manage and resolve customer complaints</p>
                    </div>
                </div>

                {error && <div className="alert alert-error">{error}</div>}
                {success && <div className="alert alert-success">{success}</div>}

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">📊</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.total}</div>
                            <div className="stat-label">Total Complaints</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">🆕</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.open}</div>
                            <div className="stat-label">Open</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">⚙️</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.inProgress}</div>
                            <div className="stat-label">In Progress</div>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon">✅</div>
                        <div className="stat-content">
                            <div className="stat-value">{stats.closed}</div>
                            <div className="stat-label">Closed</div>
                        </div>
                    </div>
                </div>

                <div className="filter-section">
                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
                            onClick={() => setFilter('ALL')}
                        >
                            All ({complaints.length})
                        </button>
                        <button
                            className={`filter-btn ${filter === 'OPEN' ? 'active' : ''}`}
                            onClick={() => setFilter('OPEN')}
                        >
                            Open ({stats.open})
                        </button>
                        <button
                            className={`filter-btn ${filter === 'IN_PROGRESS' ? 'active' : ''}`}
                            onClick={() => setFilter('IN_PROGRESS')}
                        >
                            In Progress ({stats.inProgress})
                        </button>
                        <button
                            className={`filter-btn ${filter === 'CLOSED' ? 'active' : ''}`}
                            onClick={() => setFilter('CLOSED')}
                        >
                            Closed ({stats.closed})
                        </button>
                    </div>
                </div>

                <div className="complaints-section">
                    {filteredComplaints.length === 0 ? (
                        <div className="empty-state">
                            <div className="empty-icon">📋</div>
                            <h3>No complaints found</h3>
                            <p className="text-secondary">No complaints match the selected filter</p>
                        </div>
                    ) : (
                        <div className="complaints-list">
                            {filteredComplaints.map((complaint) => (
                                <div key={complaint._id} className="card complaint-card-support">
                                    <div className="complaint-header">
                                        <div>
                                            <h3>{complaint.title}</h3>
                                            <div className="complaint-user">
                                                <span className="user-icon">👤</span>
                                                <span>{complaint.userId?.name || 'Unknown User'}</span>
                                                <span className="text-muted">({complaint.userId?.email})</span>
                                            </div>
                                        </div>
                                        <span className={getStatusClass(complaint.status)}>
                                            {complaint.status.replace('_', ' ')}
                                        </span>
                                    </div>

                                    <div className="complaint-meta">
                                        <span className="category-badge">{complaint.category}</span>
                                        <span className="text-muted">
                                            Created: {new Date(complaint.createdAt).toLocaleDateString()}
                                        </span>
                                        <span className="text-muted">
                                            Updated: {new Date(complaint.updatedAt).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <p className="complaint-description">{complaint.description}</p>

                                    <div className="complaint-actions">
                                        <label className="form-label">Update Status:</label>
                                        <div className="status-buttons">
                                            <button
                                                className={`btn btn-sm ${complaint.status === 'OPEN' ? 'btn-primary' : 'btn-secondary'}`}
                                                onClick={() => updateStatus(complaint._id, 'OPEN')}
                                                disabled={complaint.status === 'OPEN'}
                                            >
                                                Open
                                            </button>
                                            <button
                                                className={`btn btn-sm ${complaint.status === 'IN_PROGRESS' ? 'btn-primary' : 'btn-secondary'}`}
                                                onClick={() => updateStatus(complaint._id, 'IN_PROGRESS')}
                                                disabled={complaint.status === 'IN_PROGRESS'}
                                            >
                                                In Progress
                                            </button>
                                            <button
                                                className={`btn btn-sm ${complaint.status === 'CLOSED' ? 'btn-success' : 'btn-secondary'}`}
                                                onClick={() => updateStatus(complaint._id, 'CLOSED')}
                                                disabled={complaint.status === 'CLOSED'}
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SupportDashboard;
