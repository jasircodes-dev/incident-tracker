import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { incidentService } from '../services/incidentService';
import './IncidentList.css';

const SEVERITIES = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const STATUSES = ['OPEN', 'MITIGATED', 'RESOLVED'];

function IncidentList() {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  
  const [search, setSearch] = useState('');
  const [severity, setSeverity] = useState('');
  const [status, setStatus] = useState('');
  const [service, setService] = useState('');
  
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortDir, setSortDir] = useState('desc');
  
  const [searchDebounce, setSearchDebounce] = useState(null);

  const fetchIncidents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {
        page,
        size: 10,
        sortBy,
        sortDir,
      };
      
      if (search) params.search = search;
      if (severity) params.severity = severity;
      if (status) params.status = status;
      if (service) params.service = service;
      
      const data = await incidentService.getIncidents(params);
      setIncidents(data.content);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
    } catch (err) {
      setError('Failed to load incidents');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, sortBy, sortDir, search, severity, status, service]);

  useEffect(() => {
    fetchIncidents();
  }, [fetchIncidents]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    
    if (searchDebounce) clearTimeout(searchDebounce);
    
    const timer = setTimeout(() => {
      setPage(0);
    }, 500);
    
    setSearchDebounce(timer);
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDir('asc');
    }
    setPage(0);
  };

  const handleFilterChange = (filterName, value) => {
    if (filterName === 'severity') setSeverity(value);
    if (filterName === 'status') setStatus(value);
    if (filterName === 'service') setService(value);
    setPage(0);
  };

  const getSortIcon = (column) => {
    if (sortBy !== column) return '⇅';
    return sortDir === 'asc' ? '↑' : '↓';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });
  };

  const getSeverityClass = (sev) => `severity severity-${sev.toLowerCase()}`;
  const getStatusClass = (st) => `status status-${st.toLowerCase()}`;

  return (
    <div className="incident-list">
      <div className="filters">
        <input
          type="text"
          placeholder="Search by title, service, or owner..."
          value={search}
          onChange={handleSearchChange}
          className="search-input"
        />
        
        <select value={severity} onChange={(e) => handleFilterChange('severity', e.target.value)}>
          <option value="">All Severities</option>
          {SEVERITIES.map(sev => (
            <option key={sev} value={sev}>{sev}</option>
          ))}
        </select>
        
        <select value={status} onChange={(e) => handleFilterChange('status', e.target.value)}>
          <option value="">All Statuses</option>
          {STATUSES.map(st => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>
        
        <input
          type="text"
          placeholder="Filter by service..."
          value={service}
          onChange={(e) => handleFilterChange('service', e.target.value)}
          className="service-filter"
        />
        
        <button onClick={() => {
          setSearch('');
          setSeverity('');
          setStatus('');
          setService('');
          setPage(0);
        }} className="btn-secondary">
          Clear Filters
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading incidents...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <>
          <div className="table-info">
            Showing {incidents.length} of {totalElements} incidents
          </div>
          
          <div className="table-container">
            <table className="incident-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort('title')} className="sortable">
                    Title {getSortIcon('title')}
                  </th>
                  <th onClick={() => handleSort('service')} className="sortable">
                    Service {getSortIcon('service')}
                  </th>
                  <th onClick={() => handleSort('severity')} className="sortable">
                    Severity {getSortIcon('severity')}
                  </th>
                  <th onClick={() => handleSort('status')} className="sortable">
                    Status {getSortIcon('status')}
                  </th>
                  <th onClick={() => handleSort('createdAt')} className="sortable">
                    Created {getSortIcon('createdAt')}
                  </th>
                  <th>Owner</th>
                </tr>
              </thead>
              <tbody>
                {incidents.map(incident => (
                  <tr 
                    key={incident.id} 
                    onClick={() => navigate(`/incidents/${incident.id}`)}
                    className="clickable-row"
                  >
                    <td className="title-cell">{incident.title}</td>
                    <td>{incident.service}</td>
                    <td>
                      <span className={getSeverityClass(incident.severity)}>
                        {incident.severity}
                      </span>
                    </td>
                    <td>
                      <span className={getStatusClass(incident.status)}>
                        {incident.status}
                      </span>
                    </td>
                    <td>{formatDate(incident.createdAt)}</td>
                    <td>{incident.owner || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page === 0}
              className="btn-secondary"
            >
              Previous
            </button>
            
            <span className="page-info">
              Page {page + 1} of {totalPages}
            </span>
            
            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages - 1}
              className="btn-secondary"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default IncidentList;
