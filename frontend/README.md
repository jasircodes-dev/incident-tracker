# Incident Tracker - Frontend

React-based web application for managing production incidents.

## Tech Stack
- React 18
- React Router v6
- Vite (build tool)
- Axios (HTTP client)
- Pure CSS (no UI framework)

## Running the Application

### Development Mode
```bash
npm install
npm run dev
```

The app will open at `http://localhost:3000`

### Production Build
```bash
npm run build
npm run preview
```

## Features

### Incident List Page
- Server-side pagination (10 items per page)
- Debounced search across title, service, and owner
- Filter by severity (SEV1-SEV4)
- Filter by status (OPEN, MITIGATED, RESOLVED)
- Filter by service name
- Column sorting (click headers)
- Loading states and error handling

### Incident Detail Page
- View full incident details
- Edit mode with form validation
- Update status and other fields
- Timestamps (created/updated)

### Create Incident Page
- Form with validation
- Required field indicators
- Error messages
- Success redirect to detail page

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── IncidentList.jsx       # Main list view
│   │   ├── IncidentList.css
│   │   ├── IncidentDetail.jsx     # Detail/edit view
│   │   ├── IncidentDetail.css
│   │   ├── CreateIncident.jsx     # Create form
│   │   └── CreateIncident.css
│   ├── services/
│   │   └── incidentService.js     # API client
│   ├── App.jsx                    # Main app component
│   ├── App.css                    # Global styles
│   └── main.jsx                   # Entry point
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
└── package.json                   # Dependencies
```

## Environment Variables

The app uses Vite's proxy to forward API requests:
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080`

To change the API URL, edit `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://your-api-server:8080',
        changeOrigin: true,
      }
    }
  }
})
```

## Key Design Patterns

### Debounced Search
Search input waits 500ms after user stops typing before making API call.

### Pagination State
```javascript
const [page, setPage] = useState(0);
const [totalPages, setTotalPages] = useState(0);
```

### Error Handling
```javascript
try {
  const data = await incidentService.getIncidents(params);
  setIncidents(data.content);
} catch (err) {
  setError('Failed to load incidents');
}
```

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance
- Lazy loading with pagination
- Debounced search reduces API calls
- Minimal dependencies (~5MB bundle size)
