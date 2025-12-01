# Honors Inventory Management System

A full-stack inventory management system built for the USF Judy Genshaft Honors College IT Team coding challenge

## live Deployment

**Live URL:** 

The application is deployed on Render with:
- Backend API: Serves both API endpoints and frontend
- Database: PostgreSQL hosted on Render
- Frontend: Built and served by backend

## Project Overview

This system allows the Honors IT Team to:
- Track equipment across multiple locations (Warehouse, Classrooms, Offices)
- Add new equipment (automatically assigned to warehouse)
- Edit equipment details (model, type)
- Transfer equipment between locations
- Delete equipment when broken or obsolete
- View equipment distribution through interactive charts
- Filter and search equipment by location and type

## 📝 Notes

- Equipment types and models can be entered as free text
- Location names should follow format: "HON XXXX" for consistency
- Building types are restricted to: Classroom, Office, Warehouse
- When transferring equipment, if location doesn't exist, it will be created automatically

### Frontend

- React 18
- TypeScript
- Vite
- Recharts (for data visualization)
- Axios (for API calls)

### Backend
- Node.js
- Express.js
- TypeScript
- PostgreSQL (database)

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v20.16.0 or higher)
- **npm** (v10.8.1 or higher)
- **PostgreSQL** (v14 or higher)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd IT_Coding_challenge
```

### 2. Database Setup

#### Start PostgreSQL
```bash
# Mac
brew services start postgresql

# Linux
sudo service postgresql start

# Windows
# Start PostgreSQL service from Services
```

#### Create Database and Run SQL Script
```bash
# Connect to PostgreSQL
psql postgres

# Create database
CREATE DATABASE honors_inventory;

# Exit psql
\q

# Run the initialization script
psql -d honors_inventory -f init.sql
```

#### Verify Database Setup
```bash
psql honors_inventory

# Check if tables were created
\dt

# Check sample data
SELECT * FROM locations;
SELECT * FROM equipment;

# Exit
\q
```

### 3. Backend Setup
```bash
# Navigate to backend directory
cd backend
# Install dependencies
npm install
# Create .env file
cp .env.example .env

# Edit .env file with your database credentials
# Update the following values:
# DB_HOST=localhost
# DB_PORT=5432
# DB_NAME=honors_inventory
# DB_USER=your_postgres_username
# DB_PASSWORD=your_postgres_password (leave empty if no password)
# PORT=5002
```

### 4. Frontend Setup
```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install

# Build the frontend
npm run build
```

## Running the Application

### Development Mode (Separate Frontend & Backend)

#### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on: `http://localhost:5002`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on: `http://localhost:5173`

---

#### Option 2: Run as Single Application (Recommended)

This serves both frontend and backend from a single URL.
```bash
# Build the frontend first
cd frontend
npm run build
cd ..

# Run the backend (which now serves the frontend too)
cd backend
npm run dev
```

**Access the application at:** `http://localhost:5002`


## API Endpoints

### Equipment Endpoints
- `GET /api/equipment` - Get all equipment
- `GET /api/equipment/:id` - Get single equipment by ID
- `POST /api/equipment` - Create new equipment (auto-assigns to warehouse)
- `PUT /api/equipment/:id` - Update equipment details
- `PATCH /api/equipment/:id/transfer` - Transfer equipment to new location
- `DELETE /api/equipment/:id` - Delete equipment

### Location Endpoints
- `GET /api/locations` - Get all locations
- `GET /api/locations/:id` - Get single location by ID
- `POST /api/locations` - Create new location

### Health Check
- `GET /api/health` - Check if server is running

---

## 🎨 Features

### Equipment Management
- **Add Equipment**: Create new equipment with model name and type
- **Edit Equipment**: Update equipment model and type
- **Transfer Equipment**: Move equipment between locations with custom room names
- **Delete Equipment**: Remove equipment from inventory
- **Auto-Warehouse Assignment**: New equipment automatically goes to warehouse

## Testing
### Test Backend API
```bash
# Health check
curl http://localhost:5002/api/health

# Get all equipment
curl http://localhost:5002/api/equipment

# Get all locations
curl http://localhost:5002/api/locations
```

### Test Complete Application
1. Start the backend: `cd backend && npm run dev`
2. Open browser: `http://localhost:5002`
3. Test all CRUD operations through the UI

---

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5002
lsof -ti:5002 | xargs kill -9

# Or use a different port in .env
PORT=5003
```

### Database Connection Error
- Verify PostgreSQL is running
- Check .env credentials match your PostgreSQL setup
- Ensure database `honors_inventory` exists

### Frontend Not Loading
- Make sure you ran `npm run build` in frontend folder
- Check that `frontend/dist` directory exists
- Restart backend server after building frontend

### Module Not Found Errors
```bash
# Reinstall dependencies
cd backend && rm -rf node_modules && npm install
cd ../frontend && rm -rf node_modules && npm install
```

## Acknowledgments

Built as part of the Honors IT Team Coding Challenge for demonstrating full-stack development skills with React, TypeScript, Node.js, Express, and PostgreSQL.

---

**Last Updated:** December 2025