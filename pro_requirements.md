# IncidentIQ – Engineering Incident Management System

## 1. Project Overview

IncidentLens is a MERN stack web application designed to help software engineering teams report, investigate, track and resolve software incidents.

## 2. Problem Statement

Software engineering teams frequently face application failures, API errors, database connection problems and deployment issues.

Incident information is often scattered across different communication channels, logs and documents. Developers struggle to track unresolved incidents, document root causes and maintain a history of previous solutions.

IncidentLens provides a centralized platform for managing the complete incident lifecycle.

## 3. Objectives

- Centralize software incident reporting.
- Track incident severity and status.
- Maintain investigation notes.
- Record root causes and resolutions.
- Provide incident history and dashboard statistics.
- Improve visibility into unresolved engineering issues.

## 4. Technology Stack

Frontend:
- React.js
- Vite
- CSS

Backend:
- Node.js
- Express.js

Database:
- MongoDB
- Mongoose

Development:
- VS Code
- CodeZero
- Git and GitHub

## 5. Core Features

1. Engineering dashboard.
2. Create and manage incidents.
3. Incident severity management.
4. Incident status tracking.
5. Investigation notes.
6. Root cause and resolution documentation.
7. Search and filtering.
8. Dashboard statistics.

## 6. Incident Severity

- Low
- Medium
- High
- Critical

## 7. Incident Status

- Open
- Investigating
- Resolved
- Closed

## 8. Incident Information

Each incident should contain:

- Title
- Description
- Affected service
- Severity
- Status
- Error message or logs
- Repository URL
- Related commit URL
- Assigned engineer
- Investigation notes
- Root cause
- Resolution
- Created date
- Updated date

## 9. Functional Requirements

- Users should be able to create incidents.
- Users should be able to view all incidents.
- Users should be able to update incident information.
- Users should be able to change incident status.
- Users should be able to add investigation notes.
- Users should be able to record root causes and resolutions.
- Users should be able to delete incidents.
- Users should be able to search and filter incidents.
- Dashboard statistics should reflect database records.

## 10. Non-Functional Requirements

- Maintainable project architecture.
- Input validation.
- Centralized error handling.
- Secure handling of environment variables.
- Reusable React components.
- RESTful API design.
- Responsive user interface.
- Meaningful API testing.

## 11. Scope and Limitations

This is an MVP application.

It will not initially include:
- Real-time production monitoring.
- Automatic incident detection.
- Third-party monitoring integrations.
- Email notifications.
- Multi-user authentication and authorization.

Incidents will be reported manually by users.

## 12. Expected Outcome

A fully functional MERN application demonstrating frontend development, backend API development, database integration, validation, error handling, testing and maintainable software architecture.