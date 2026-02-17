## Running the Application

### Step 1: Start Backend (Terminal 1)
```bash
cd backend
./gradlew clean
./gradlew bootRun
```
✓ Backend running at http://localhost:8080

### Step 2: Start Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
✓ Frontend running at http://localhost:3000

### Step 3: Open Browser
Navigate to: **http://localhost:3000**

## 🎓 Key Implementation Highlights

**Backend:**
- Parameterized queries (SQL injection safe)
- Database indexes on filtered columns
- Bean Validation for input validation
- Server-side pagination with Spring Data
- Clean layered architecture (Controller → Service → Repository)

**Frontend:**
- Debounced search (500ms delay)
- Responsive design
- Loading and error states
- Client-side form validation
- Clean component structure

## 📚 Documentation

- `README.md` - Main documentation with design decisions
- `backend/README.md` - Backend-specific details
- `frontend/README.md` - Frontend-specific details

## ⚡ Performance

- Database indexes on frequently queried columns
- Pagination limits data transfer
- Debounced search reduces API calls
- 200 test records pre-seeded

## 🔧 Tech Stack Summary

**Backend:**
- Java 17 + Spring Boot 3.2
- Spring Data JPA + H2
- Maven
- Jakarta Validation

**Frontend:**
- React 18 + React Router v6
- Vite
- Axios
- Pure CSS (no framework)

---

**Estimated Completion Time:** 6-8 hours
**Lines of Code:** ~2,000 (backend: ~800, frontend: ~1,200)
