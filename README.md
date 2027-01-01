# NGO Analytics Dashboard — Rural Education

## Project Overview

A full-stack analytics dashboard developed for a non-profit organization to monitor rural education programmes, student participation, enrollments, attendance, village coverage and volunteer activities.

The application provides interactive data visualizations, date-range comparisons, detailed record exploration and downloadable reports to support data-driven decision-making.

## Technology Stack

### Frontend
- Next.js
- React.js
- JavaScript
- Material UI
- Recharts
- Axios
- jsPDF and jsPDF-AutoTable

### Backend
- PHP
- REST APIs
- PDO (PHP Data Objects)
- Apache Server

### Database
- MySQL / MariaDB

### Development and Testing Tools
- Visual Studio Code
- XAMPP
- Postman
- Git and GitHub
- ESLint
- Lighthouse

## Key Features

- Interactive dashboard with six key performance indicators.
- Monthly enrollment bar charts.
- Attendance rate line charts.
- Programme distribution donut charts.
- Custom date-range filtering.
- Previous-period comparison and percentage changes.
- Interactive chart drill-down functionality.
- Detailed records with pagination.
- Village, student and volunteer analytics.
- CSV and PDF report exports.
- Responsive mobile, tablet and desktop layouts.
- Keyboard navigation and accessible interface components.
- Loading, error and empty-state handling.
- Static page generation and SEO metadata.

## Dashboard Modules

1. Overview
2. Enrollments
3. Attendance
4. Programmes
5. Villages
6. Students
7. Volunteers
8. Reports

## System Architecture

The Next.js frontend communicates with PHP REST APIs through Axios HTTP requests. The backend retrieves and processes data from the MySQL database using PDO and returns structured JSON responses.

Application flow:

Next.js Frontend → PHP REST APIs → MySQL Database

## Database Structure

| Table | Sample Records |
|---|---:|
| villages | 12 |
| students | 250 |
| volunteers | 35 |
| programmes | 24 |
| enrollments | 300 |
| attendance | 5497 |
| Total | 6118 |

The database contains relational tables with primary keys, foreign keys and data integrity constraints.

All sample records are fictional and intended for demonstration purposes.

## API Endpoints

Base URL:

`http://localhost/ngo_analytics/backend/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | summary.php | Dashboard KPIs and period comparison |
| GET | enrollments.php | Enrollment analytics |
| GET | attendance.php | Attendance analytics |
| GET | programmes.php | Programme analytics |
| GET | villages.php | Village analytics |
| GET | students.php | Student analytics |
| GET | volunteers.php | Volunteer analytics |
| GET | records.php | Detailed records and drill-down |

The APIs support date-range filtering, input validation, structured JSON responses and appropriate HTTP error responses.

The records API also supports month, programme category and village-based filtering.

## Project Structure

    ngo_analytics/
    ├── frontend/
    │   ├── src/
    │   │   ├── app/
    │   │   ├── components/
    │   │   ├── hooks/
    │   │   ├── services/
    │   │   ├── theme/
    │   │   └── utils/
    │   └── package.json
    ├── backend/
    │   ├── api/
    │   ├── config/
    │   ├── helpers/
    │   ├── database/
    │   │   └── ngo_analytics.sql
    │   └── index.php
    └── README.md

## Installation and Setup

### Prerequisites

- Node.js and npm
- XAMPP with Apache and MySQL
- Git

### Step 1: Project Setup

Clone or download the repository into the XAMPP htdocs directory.

    C:\xampp\htdocs\ngo_analytics

### Step 2: Start XAMPP

Start Apache and MySQL from the XAMPP Control Panel.

### Step 3: Database Setup

1. Open http://localhost/phpmyadmin.
2. Create a database named ngo_analytics.
3. Import backend/database/ngo_analytics.sql.
4. Configure database credentials in backend/config/database.php if required.

### Step 4: Frontend Setup

Open a terminal inside the frontend directory.

    npm install

Create a .env.local file inside the frontend directory and add:

    NEXT_PUBLIC_API_BASE_URL=http://localhost/ngo_analytics/backend/api

### Step 5: Run the Application

    npm run dev

Open http://localhost:3000 in your browser.

### Production Build

    npm run build

## Testing and Quality Assurance

The following testing activities were performed:

- REST API testing using Postman.
- Date-range validation.
- Period comparison testing.
- Chart drill-down testing.
- CSV and PDF export testing.
- Responsive design testing.
- Keyboard accessibility testing.
- API error and empty-state testing.
- ESLint validation.
- Next.js production build verification.

## Lighthouse Audit Results

The local Overview page achieved the following reported Lighthouse scores:

| Category | Score |
|---|---:|
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

Accessibility improvements included color contrast correction, semantic heading hierarchy and valid HTML navigation structure.

## Rendering Strategy

The application uses Next.js static generation for the initial page structure and client-side API requests for dynamic analytics data.

## Project Limitations

- The application uses fictional demonstration data.
- Authentication and authorization are outside the current project scope.
- Historical status changes are not independently tracked.
- Live analytics require an operational PHP backend and MySQL database.

## Developer

**Syed Hasnain Ahmed**

MCA Student — Sardar Patel University

Full Stack Development Intern

## Project Status

Application development, local functional testing and production build verification completed. Public deployment and final submission are pending.

## Live Deployment

**Live Website:** https://ngo-analytics.rf.gd/

**Hosting Platform:** InfinityFree

### Production Architecture

- Frontend: Next.js static export
- Backend: PHP REST APIs
- Database: MySQL
- Frontend and backend hosted on the same domain
- Secure production database configuration
- Optimized JavaScript bundles using dynamic imports

### Production Testing

- Dashboard navigation
- Date-range filtering and period comparison
- Chart drill-down and pagination
- CSV and PDF exports
- Mobile responsiveness
- Loading, error and empty states
- Database connectivity
- Configuration directory access protection

All listed production functionality tests passed during manual testing.