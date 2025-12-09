-- Carbon Emissions Database Schema Reference
-- This file shows the expected schema structure
-- DO NOT run this file if your tables already exist with data

-- Expected table structure:

-- states table
-- state_id INT PRIMARY KEY
-- state_name VARCHAR(100)

-- industry_sectors table
-- sector_id INT PRIMARY KEY
-- sector_name VARCHAR(100)

-- emissions table
-- emission_id INT PRIMARY KEY
-- state_id INT (FK to states.state_id)
-- sector_id INT (FK to industry_sectors.sector_id)
-- year INT
-- emission_value FLOAT

-- This application will fetch data from your existing tables using SELECT queries only.
-- No data will be inserted or modified.
