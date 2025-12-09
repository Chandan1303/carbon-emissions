# Backend API - Carbon Emissions Dashboard

## Overview

This Express.js backend connects to your **existing MySQL database** and provides RESTful API endpoints to fetch carbon emissions data.

**Important**: This API only performs **SELECT queries**. No data is created, inserted, or modified.

---

## API Endpoints

All endpoints return JSON responses with this structure:
```json
{
  "success": true,
  "data": [...],
  "count": 10  // optional
}
```

### 1. Get All States
```
GET /api/states
```

**SQL Query:**
```sql
SELECT * FROM states ORDER BY state_name
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "state_id": 1,
      "state_name": "Maharashtra"
    },
    ...
  ]
}
```

---

### 2. Get All Industry Sectors
```
GET /api/sectors
```

**SQL Query:**
```sql
SELECT * FROM industry_sectors ORDER BY sector_name
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "sector_id": 1,
      "sector_name": "Power Generation"
    },
    ...
  ]
}
```

---

### 3. Get All Emissions
```
GET /api/emissions
```

**SQL Query:**
```sql
SELECT 
  e.emission_id,
  e.state_id,
  s.state_name,
  e.sector_id,
  i.sector_name,
  e.year,
  e.emission_value
FROM emissions e
JOIN states s ON e.state_id = s.state_id
JOIN industry_sectors i ON e.sector_id = i.sector_id
ORDER BY e.year DESC, s.state_name, i.sector_name
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "emission_id": 1,
      "state_id": 1,
      "state_name": "Maharashtra",
      "sector_id": 1,
      "sector_name": "Power Generation",
      "year": 2023,
      "emission_value": 165.3
    },
    ...
  ],
  "count": 150
}
```

---

### 4. Get Filtered Emissions

**Filter by State:**
```
GET /api/emissions?state_id=1
```

**Filter by Sector:**
```
GET /api/emissions?sector_id=2
```

**Filter by Year:**
```
GET /api/emissions?year=2022
```

**Combine Filters:**
```
GET /api/emissions?state_id=1&sector_id=2&year=2022
```

**SQL Query (with filters):**
```sql
SELECT 
  e.emission_id,
  e.state_id,
  s.state_name,
  e.sector_id,
  i.sector_name,
  e.year,
  e.emission_value
FROM emissions e
JOIN states s ON e.state_id = s.state_id
JOIN industry_sectors i ON e.sector_id = i.sector_id
WHERE e.state_id = ? 
  AND e.sector_id = ? 
  AND e.year = ?
ORDER BY e.year DESC
```

---

### 5. Get India-Level Summary
```
GET /api/emissions/india
```

**SQL Queries:**
```sql
-- Total emission per year
SELECT 
  year,
  SUM(emission_value) as total_emission
FROM emissions
GROUP BY year
ORDER BY year;

-- Total overall emission
SELECT SUM(emission_value) as total_emission
FROM emissions;

-- Emission by state
SELECT 
  s.state_name,
  SUM(e.emission_value) as total_emission
FROM emissions e
JOIN states s ON e.state_id = s.state_id
GROUP BY s.state_id, s.state_name
ORDER BY total_emission DESC;

-- Emission by sector
SELECT 
  i.sector_name,
  SUM(e.emission_value) as total_emission
FROM emissions e
JOIN industry_sectors i ON e.sector_id = i.sector_id
GROUP BY i.sector_id, i.sector_name
ORDER BY total_emission DESC;
```

**Response:**
```json
{
  "success": true,
  "data": {
    "yearly": [
      { "year": 2020, "total_emission": 1250.5 },
      { "year": 2021, "total_emission": 1305.8 },
      ...
    ],
    "total": 5234.7,
    "byState": [
      { "state_name": "Gujarat", "total_emission": 850.3 },
      { "state_name": "Maharashtra", "total_emission": 720.5 },
      ...
    ],
    "bySector": [
      { "sector_name": "Power Generation", "total_emission": 1200.5 },
      { "sector_name": "Manufacturing", "total_emission": 980.3 },
      ...
    ]
  }
}
```

---

### 6. Get State Trends
```
GET /api/emissions/trends/state/:state_id
```

**Example:**
```
GET /api/emissions/trends/state/1
```

**SQL Queries:**
```sql
-- Year-wise trend for state
SELECT 
  year,
  SUM(emission_value) as total_emission
FROM emissions
WHERE state_id = ?
GROUP BY year
ORDER BY year;

-- Sector-wise breakdown for state
SELECT 
  i.sector_name,
  SUM(e.emission_value) as total_emission
FROM emissions e
JOIN industry_sectors i ON e.sector_id = i.sector_id
WHERE e.state_id = ?
GROUP BY i.sector_id, i.sector_name
ORDER BY total_emission DESC;

-- State info
SELECT * FROM states WHERE state_id = ?;
```

**Response:**
```json
{
  "success": true,
  "data": {
    "state": {
      "state_id": 1,
      "state_name": "Maharashtra"
    },
    "yearlyTrend": [
      { "year": 2020, "total_emission": 396.6 },
      { "year": 2021, "total_emission": 414.7 },
      ...
    ],
    "sectorBreakdown": [
      { "sector_name": "Power Generation", "total_emission": 631.8 },
      { "sector_name": "Manufacturing", "total_emission": 511.8 },
      ...
    ]
  }
}
```

---

### 7. Get Sector Trends
```
GET /api/emissions/trends/sector/:sector_id
```

**Example:**
```
GET /api/emissions/trends/sector/1
```

**SQL Queries:**
```sql
-- Year-wise trend for sector
SELECT 
  year,
  SUM(emission_value) as total_emission
FROM emissions
WHERE sector_id = ?
GROUP BY year
ORDER BY year;

-- State-wise breakdown for sector
SELECT 
  s.state_name,
  s.state_id,
  SUM(e.emission_value) as total_emission
FROM emissions e
JOIN states s ON e.state_id = s.state_id
WHERE e.sector_id = ?
GROUP BY s.state_id, s.state_name
ORDER BY total_emission DESC;

-- Sector info
SELECT * FROM industry_sectors WHERE sector_id = ?;
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sector": {
      "sector_id": 1,
      "sector_name": "Power Generation"
    },
    "yearlyTrend": [
      { "year": 2020, "total_emission": 466.4 },
      { "year": 2021, "total_emission": 481.1 },
      ...
    ],
    "stateBreakdown": [
      { "state_id": 2, "state_name": "Gujarat", "total_emission": 752.0 },
      { "state_id": 1, "state_name": "Maharashtra", "total_emission": 631.8 },
      ...
    ]
  }
}
```

---

## Error Responses

All errors return:
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `404` - Resource not found
- `500` - Internal server error

---

## Database Connection

The API uses a MySQL connection pool for optimal performance:

```javascript
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

---

## Running the Server

```bash
# Install dependencies
npm install

# Configure .env file
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=your_password
# DB_NAME=carbon_emissions

# Start server
npm start

# Development mode (with nodemon)
npm run dev
```

Server runs on: `http://localhost:5000`

---

## Testing Endpoints

Use curl, Postman, or browser:

```bash
# Health check
curl http://localhost:5000/health

# Get states
curl http://localhost:5000/api/states

# Get emissions with filters
curl "http://localhost:5000/api/emissions?year=2022"

# Get India summary
curl http://localhost:5000/api/emissions/india
```

---

## Security Features

✅ CORS enabled for frontend access
✅ Environment variables for sensitive data
✅ SQL injection prevention (parameterized queries)
✅ Error handling middleware
✅ Request logging

---

## Notes

- All queries are **read-only** (SELECT only)
- No data modification occurs
- Connection pool manages database connections efficiently
- Proper error handling for database failures
- JSON responses for all endpoints
