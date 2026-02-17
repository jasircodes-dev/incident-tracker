import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { incidentService } from '../services/incidentService';
import './IncidentDetail.css';

const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];

function IncidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    service: '',
    severity: '',
    status: '',
    owner: '',
    summary: ''
  });

  useEffect(() => {
    fetchIncident();
  }, [id]);

  const fetchIncident = async () => {
    try {
      setLoading(true);
      const data = await incidentService.getIncidentById(id);
      setIncident(data);
      setFormData({
        title: data.title,
        service: data.service,
        severity: data.severity,
        status: data.status,
        owner: data.owner || '',
        summary: data.summary || ''
      });
    } catch (err) {
      setError('Failed to load incident');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await incidentService.updateIncident(id, formData);
      await fetchIncident();
      setEditing(false);
    } catch (err) {
      alert('Failed to update incident');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      title: incident.title,
      service: incident.service,
      severity: incident.severity,
      status: incident.status,
      owner: incident.owner || '',
      summary: incident.summary || ''
    });
    setEditing(false);
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="loading">Loading incident...</div>;
  }

  if (error || !incident) {
    return <div className="error">{error || 'Incident not found'}</div>;
  }

  return (
    <div className="incident-detail">
      <div className="detail-header">
        <button onClick={() => navigate('/')} className="btn-back">
          ← Back to List
        </button>
        
        {!editing ? (
          <button onClick={() => setEditing(true)} className="btn-primary">
            Edit Incident
          </button>
        ) : (
          <div className="edit-actions">
            <button onClick={handleSave} disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button onClick={handleCancel} disabled={saving} className="btn-secondary">
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="detail-content">
        <div className="detail-section">
          <h2>Incident Details</h2>
          
          <div className="form-group">
            <label>Title</label>
            {editing ? (
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-input"
              />
            ) : (
              <div className="detail-value">{incident.title}</div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Service</label>
              {editing ? (
                <input
                  type="text"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="form-input"
                />
              ) : (
                <div className="detail-value">{incident.service}</div>
              )}
            </div>

            <div className="form-group">
              <label>Owner</label>
              {editing ? (
                <input
                  type="text"
                  name="owner"
                  value={formData.owner}
                  onChange={handleChange}
                  placeholder="Optional"
                  className="form-input"
                />
              ) : (
                <div className="detail-value">{incident.owner || '-'}</div>
              )}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Severity</label>
              {editing ? (
                <select
                  name="severity"
                  value={formData.severity}
                  onChange={handleChange}
                  className="form-select"
                >
                  {SEVERITIES.map(sev => (
                    <option key={sev} value={sev}>{sev}</option>
                  ))}
                </select>
              ) : (
                <span className={`severity severity-${incident.severity.toLowerCase()}`}>
                  {incident.severity}
                </span>
              )}
            </div>

            <div className="form-group">
              <label>Status</label>
              {editing ? (
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-select"
                >
                  {STATUSES.map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              ) : (
                <span className={`status status-${incident.status.toLowerCase()}`}>
                  {incident.status}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Summary</label>
            {editing ? (
              <textarea
                name="summary"
                value={formData.summary}
                onChange={handleChange}
                rows="5"
                placeholder="Optional incident summary..."
                className="form-textarea"
              />
            ) : (
              <div className="detail-value summary">
                {incident.summary || 'No summary provided'}
              </div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Created At</label>
              <div className="detail-value">{formatDateTime(incident.createdAt)}</div>
            </div>

            <div className="form-group">
              <label>Updated At</label>
              <div className="detail-value">{formatDateTime(incident.updatedAt)}</div>
            </div>
          </div>

          <div className="form-group">
            <label>Incident ID</label>
            <div className="detail-value code">{incident.id}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IncidentDetail;
