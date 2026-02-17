# Incident Tracker - Full Stack Application

A production-ready incident tracking system built with React and Spring Boot, featuring server-side pagination, filtering, sorting, and full CRUD operations.

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The backend server will start on `http://localhost:8080`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend application will start on `http://localhost:3000`

### Access the Application
Open your browser and navigate to `http://localhost:3000`

## 📚 API Overview

### Base URL
`http://localhost:8080/api/incidents`

### Endpoints

#### 1. Create Incident
```
POST /api/incidents
Content-Type: application/json

{
  "title": "API Timeout in Payment Service",
  "service": "Payment",
  "severity": "SEV2",
  "status": "OPEN",
  "owner": "john@team",
  "summary": "Users experiencing 30s timeouts on checkout"
}
```

**Response:** `201 Created` with incident object

#### 2. Get Incidents (Paginated)
```
GET /api/incidents?page=0&size=10&sortBy=createdAt&sortDir=desc&search=login&severity=SEV1&status=OPEN&service=Auth
```

**Query Parameters:**
- `page` (int, default: 0) - Page number (zero-indexed)
- `size` (int, default: 10) - Items per page
- `sortBy` (string, default: "createdAt") - Column to sort by
- `sortDir` (string, default: "desc") - Sort direction (asc/desc)
- `search` (string, optional) - Search across title, service, owner
- `severity` (enum, optional) - Filter by SEV1, SEV2, SEV3, SEV4
- `status` (enum, optional) - Filter by OPEN, MITIGATED, RESOLVED
- `service` (string, optional) - Exact service name filter

**Response:** `200 OK`
```json
{
  "content": [...],
  "page": 0,
  "size": 10,
  "totalElements": 200,
  "totalPages": 20,
  "first": true,
  "last": false
}
```

#### 3. Get Incident by ID
```
GET /api/incidents/{id}
```

**Response:** `200 OK` with incident object or `404 Not Found`

#### 4. Update Incident
```
PATCH /api/incidents/{id}
Content-Type: application/json

{
  "status": "RESOLVED",
  "summary": "Issue resolved by rolling back deployment"
}
```

**Response:** `200 OK` with updated incident

## 🏗️ Architecture

### Backend Stack
- **Framework:** Spring Boot 3.2.0
- **Database:** H2 (in-memory) with JPA/Hibernate
- **Language:** Java 17
- **Build Tool:** Maven
- **Validation:** Jakarta Bean Validation

### Frontend Stack
- **Framework:** React 18
- **Router:** React Router v6
- **Build Tool:** Vite
- **HTTP Client:** Axios
- **Styling:** Pure CSS (no frameworks)

### Database Schema

```sql
CREATE TABLE incidents (
  id UUID PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  service VARCHAR(100) NOT NULL,
  severity VARCHAR(10) NOT NULL, -- SEV1, SEV2, SEV3, SEV4
  status VARCHAR(20) NOT NULL,   -- OPEN, MITIGATED, RESOLVED
  owner VARCHAR(100),
  summary TEXT,
  created_at TIMESTAMP NOT NULL,
  updated_at TIMESTAMP NOT NULL
);

-- Indexes for optimized queries
CREATE INDEX idx_severity ON incidents(severity);
CREATE INDEX idx_status ON incidents(status);
CREATE INDEX idx_service ON incidents(service);
CREATE INDEX idx_created_at ON incidents(created_at);
```

## 🎯 Design Decisions & Tradeoffs

### 1. Database Choice: H2 In-Memory
**Decision:** Used H2 embedded database instead of PostgreSQL/MySQL

**Rationale:**
- Zero configuration required for reviewers
- Perfect for assignment/demo purposes
- Easy to reset and seed data
- Fast development iteration

**Tradeoff:** Production would need PostgreSQL/MySQL with persistent storage

**Migration Path:**
```properties
# Switch to PostgreSQL
spring.datasource.url=jdbc:postgresql://localhost:5432/incidents
spring.datasource.username=postgres
spring.datasource.password=password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
```

### 2. Server-Side Pagination
**Decision:** Implemented pagination, filtering, and sorting on the backend

**Rationale:**
- Efficient for large datasets (scales beyond 200 records)
- Reduces network payload
- Better database performance with indexed queries
- Industry standard practice

**Implementation:**
- Uses Spring Data's `Pageable` interface
- Custom JPQL query with dynamic filters
- Database indexes on commonly filtered columns

### 3. Filtering Strategy
**Decision:** Combined filtering with parameterized JPQL query

**Rationale:**
- SQL injection prevention via parameterized queries
- Single database roundtrip
- Leverages database indexes
- Type-safe with JPA

**Alternative Considered:** JPA Specifications
- More flexible but added complexity for this scope
- Would implement for more dynamic filter requirements

### 4. Frontend State Management
**Decision:** React useState/useEffect without Redux/Zustand

**Rationale:**
- Application state is simple and localized
- No complex shared state requirements
- Reduces bundle size and dependencies
- Easier to understand and maintain

**When to Add Redux:**
- User authentication state
- Multiple pages need shared incident data
- Offline-first requirements
- Complex caching strategies

### 5. Debounced Search
**Decision:** 500ms debounce on search input

**Rationale:**
- Reduces API calls while typing
- Better UX (no lag)
- Lower server load

**Implementation:**
```javascript
const handleSearchChange = (e) => {
  setSearch(e.target.value);
  clearTimeout(searchDebounce);
  setSearchDebounce(setTimeout(() => setPage(0), 500));
};
```

### 6. Validation Approach
**Decision:** Bean Validation on backend, form validation on frontend

**Rationale:**
- Backend validation is security-critical (never trust client)
- Frontend validation improves UX (immediate feedback)
- Declarative annotations (@NotBlank, @NotNull) are maintainable

### 7. Error Handling
**Decision:** Simple RuntimeException with @ExceptionHandler

**Rationale:**
- Sufficient for assignment scope
- Clear error messages to frontend

**Production Enhancement:**
```java
@ControllerAdvice
public class GlobalExceptionHandler {
  @ExceptionHandler(IncidentNotFoundException.class)
  public ResponseEntity<ErrorResponse> handle(IncidentNotFoundException ex) {
    return ResponseEntity.status(404).body(new ErrorResponse(ex.getMessage()));
  }
}
```

### 8. Data Seeder
**Decision:** CommandLineRunner that seeds 200 records on startup

**Rationale:**
- Automated test data generation
- Reproducible demo environment
- Tests pagination immediately

**Production:** Would use Flyway/Liquibase migrations instead

## 🔧 Improvements with More Time

### Backend Improvements

1. **Authentication & Authorization**
   ```java
   @PreAuthorize("hasRole('ENGINEER')")
   public Incident updateIncident(...) { }
   ```

2. **Audit Logging**
   - Track who changed what and when
   - Use Spring Data JPA's `@CreatedBy` and `@LastModifiedBy`

3. **Caching**
   ```java
   @Cacheable(value = "incidents", key = "#id")
   public Incident getIncidentById(UUID id) { }
   ```

4. **Rate Limiting**
   - Prevent API abuse
   - Use Bucket4j or Spring Cloud Gateway

5. **API Versioning**
   - `/api/v1/incidents` for backward compatibility

6. **OpenAPI Documentation**
   ```xml
   <dependency>
     <groupId>org.springdoc</groupId>
     <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
   </dependency>
   ```

7. **Database Migrations**
   - Replace `ddl-auto=create-drop` with Flyway
   - Version-controlled schema changes

8. **Monitoring & Metrics**
   - Spring Boot Actuator endpoints
   - Prometheus metrics
   - Distributed tracing with Zipkin

### Frontend Improvements

1. **TypeScript**
   - Type safety for API responses
   - Better IDE autocomplete
   - Catch errors at compile time

2. **Form Library**
   ```javascript
   // React Hook Form for complex validation
   const { register, handleSubmit, formState: { errors } } = useForm();
   ```

3. **Data Fetching Library**
   ```javascript
   // React Query for caching, background updates
   const { data, isLoading } = useQuery(['incidents', params], 
     () => fetchIncidents(params)
   );
   ```

4. **Toast Notifications**
   - Success/error feedback for actions
   - Use react-hot-toast or similar

5. **Optimistic Updates**
   - Update UI before server response
   - Rollback on failure

6. **Infinite Scroll**
   - Alternative to pagination for better UX
   - Load more on scroll

7. **Export Functionality**
   - Download incidents as CSV/Excel
   - Backend endpoint for report generation

8. **Real-time Updates**
   - WebSocket connection for live incident updates
   - Show when others are viewing/editing

9. **Keyboard Shortcuts**
   - `n` for new incident
   - `?` for help modal
   - Arrow keys for navigation

10. **Accessibility (a11y)**
    - ARIA labels
    - Keyboard navigation
    - Screen reader support
    - Color contrast compliance

### DevOps Improvements

1. **Docker Compose**
   ```yaml
   version: '3.8'
   services:
     backend:
       build: ./backend
       ports: ["8080:8080"]
     frontend:
       build: ./frontend
       ports: ["3000:3000"]
     postgres:
       image: postgres:15
   ```

2. **CI/CD Pipeline**
   - GitHub Actions for automated testing
   - Deploy to AWS/Heroku/Vercel

3. **Environment Configuration**
   - Separate dev/staging/prod configs
   - Secrets management (AWS Secrets Manager)

4. **Logging**
   - Structured JSON logging
   - ELK stack or CloudWatch

5. **Testing**
   - Backend: JUnit + MockMvc + Testcontainers
   - Frontend: Jest + React Testing Library
   - E2E: Playwright or Cypress

## 📊 Performance Considerations

### Current Implementation
- Database indexes on filtered columns (severity, status, service, createdAt)
- Lazy loading with pagination (only fetch needed records)
- Debounced search (reduces API calls)

### Scalability Limits
- H2 in-memory: Limited by RAM, single instance
- No connection pooling optimization
- No query result caching

### Production Recommendations
- PostgreSQL with connection pooling (HikariCP)
- Redis for caching frequently accessed data
- CDN for frontend assets
- Horizontal scaling with load balancer
- Read replicas for reporting queries

## 📝 Testing the Application

### Manual Test Cases

1. **Create Incident**
   - Click "New Incident"
   - Fill required fields (title, service)
   - Verify validation messages on empty submit
   - Create and verify redirect to detail page

2. **Pagination**
   - Verify 10 incidents per page
   - Click next/previous buttons
   - Check page numbers update correctly

3. **Search**
   - Type "Login" - should filter results
   - Verify debounce (no immediate API call)
   - Clear search - should show all results

4. **Filtering**
   - Filter by SEV1 - should show only SEV1 incidents
   - Combine severity + status filters
   - Clear filters button resets all

5. **Sorting**
   - Click "Title" column header
   - Verify sort direction indicator
   - Try all sortable columns

6. **Edit Incident**
   - Click an incident row
   - Click "Edit Incident"
   - Change status to RESOLVED
   - Verify save works and timestamps update

## 🔐 Security Notes

Current implementation is suitable for assignment/demo but needs hardening for production:

1. **Missing:** CORS configuration (currently allows all origins)
2. **Missing:** Authentication/Authorization (no user login)
3. **Missing:** CSRF protection
4. **Missing:** Rate limiting
5. **Present:** Parameterized queries (SQL injection protection)
6. **Present:** Input validation (XSS prevention)

## 📄 License

This project is created as a screening assignment and is free to use for educational purposes.

## 👤 Author

Created as part of a technical screening assignment.

---

**Total Implementation Time:** ~8 hours
- Backend: 3 hours
- Frontend: 4 hours  
- Documentation: 1 hour
