import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { incidentService } from '../services/incidentService';
import './CreateIncident.css';

const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];

function CreateIncident() {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [errors, setErrors] = useState({});
  
  const [formData, setFormData] = useState({
    title: '',
    service: '',
    severity: 'SEV3',
    status: 'OPEN',
    owner: '',
    summary: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.service.trim()) {
      newErrors.service = 'Service is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    try {
      setCreating(true);
      const incident = await incidentService.createIncident(formData);
      navigate(`/incidents/${incident.id}`);
    } catch (err) {
      alert('Failed to create incident');
      console.error(err);
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="create-incident">
      <div className="create-header">
        <h2>Create New Incident</h2>
        <button onClick={() => navigate('/')} className="btn-secondary">
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="create-form">
        <div className="form-group">
          <label>
            Title <span className="required">*</span>
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Brief description of the incident"
            className={`form-input ${errors.title ? 'error' : ''}`}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>
            Service <span className="required">*</span>
          </label>
          <input
            type="text"
            name="service"
            value={formData.service}
            onChange={handleChange}
            placeholder="e.g., Backend, Payment, Auth"
            className={`form-input ${errors.service ? 'error' : ''}`}
          />
          {errors.service && <span className="error-message">{errors.service}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>
              Severity <span className="required">*</span>
            </label>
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
          </div>

          <div className="form-group">
            <label>
              Status <span className="required">*</span>
            </label>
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
          </div>
        </div>

        <div className="form-group">
          <label>Assigned To</label>
          <input
            type="text"
            name="owner"
            value={formData.owner}
            onChange={handleChange}
            placeholder="Optional - engineer email or name"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Summary</label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            rows="5"
            placeholder="Detailed description of the incident..."
            className="form-textarea"
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            disabled={creating}
            className="btn-primary btn-large"
          >
            {creating ? 'Creating...' : 'Create Incident'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateIncident;
