# IncidentIQ: 
## About IncidentIQ
**IncidentIQ** is a MERN stack-based Engineering Incident Management System designed to help development teams efficiently report, track, investigate, and resolve software incidents.
It provides a centralized platform to manage incidents based on severity and status, assign responsibilities, record investigation notes, track status changes, and document root causes and resolutions.
The system offers a dashboard with incident statistics, search, and filtering capabilities, helping teams improve incident visibility, collaboration, and resolution tracking.

### Key Objectives
- Centralize software incident management.
- Track incident severity, status, and progress.
- Maintain investigation and resolution history.
- Improve visibility into ongoing and resolved incidents.

## 1. Features
- **Dashboard:** totals for all, open, resolved and critical incidents, severity and status charts, and recent incidents with search.
- **All incidents:** searchable, filterable table by severity, status and engineer.
- **Create and edit:** a validated form for every incident field. New incidents start as Open.
- **Incident details:** status buttons that move an incident forward, a status history, investigation notes, root cause, resolution, and delete.
- **Responsive layout:** the sidebar collapses into a menu on smaller screens.
**Limits:** no login, manual reporting only, and the list shows up to 50 incidents.

## 2. Technologies
- **Frontend:** React 18, Vite 8, React Router 7, Axios, lucide-react, plain CSS.
- **Backend:** Node.js 20+, Express 4, Mongoose 8, express-validator, cors, dotenv.
- **Database:** MongoDB.
- **Tests:** Jest, Supertest, mongodb-memory-server.

## 3. Setup
1. Install Node.js 20 or newer and MongoDB 7.0 or newer (or use Docker or MongoDB Atlas).
2. Install the packages:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. In `backend/`, copy `.env.example` to `.env` and set:
   ```
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/incidentiq
   ```

## 4. Run
```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```
Open **http://localhost:5173**.
Tests: `cd backend && npm test`. Production build: `cd frontend && npm run build`.

## 5. Screenshots
**Dashboard**

![Dashboard](./screenshots/dashboard.png)


**Create incident**

![Create incident](./screenshots/incident-create.png)

**Incident details**

![Incident details](./screenshots/incident-details.png)

**Demo:** create an incident, find it in All incidents, start investigating, add a note, set the root cause and resolution, mark it resolved, then check the dashboard counts.

## 6. Development Experience – CodeZero
I used CodeZero by Frigga Cloud as an AI-assisted development workspace to understand requirements, plan architecture, organize tasks, and support the development of IncidentIQ.

## Specific Tasks Performed Using CodeZero

- Requirement Analysis: Analyzed the problem statement and identified core application features.
- Architecture Planning: Planned the MERN architecture, database schema, API structure, and development phases.
- Project Setup: Organized frontend/backend structures, dependencies, environment configurations, and shared constants.
- Implementation: Assisted with React components, Express APIs, MongoDB integration, and validation.
- Debugging & Testing: Identified errors, reviewed code, and verified application functionality.

## Benefits

- Improved development workflow and code organization.
- Simplified complex tasks through AI assistance.
- Supported structured implementation and debugging.
