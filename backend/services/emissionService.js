import pool from '../database/db.js';

// Get all states
export const getAllStates = async () => {
  const [rows] = await pool.query('SELECT * FROM states ORDER BY state_name');
  return rows;
};

// Get all industry sectors
export const getAllSectors = async () => {
  const [rows] = await pool.query('SELECT * FROM industry_sectors ORDER BY sector_name');
  return rows;
};

// Get all emissions with optional filters
export const getEmissions = async (filters = {}) => {
  let query = `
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
    WHERE 1=1
  `;
  
  const params = [];
  
  if (filters.state_id) {
    query += ' AND e.state_id = ?';
    params.push(filters.state_id);
  }
  
  if (filters.sector_id) {
    query += ' AND e.sector_id = ?';
    params.push(filters.sector_id);
  }
  
  if (filters.year) {
    query += ' AND e.year = ?';
    params.push(filters.year);
  }
  
  query += ' ORDER BY e.year DESC, s.state_name, i.sector_name';
  
  const [rows] = await pool.query(query, params);
  return rows;
};

// Get India-level summary
export const getIndiaSummary = async () => {
  // Total emission per year
  const [yearlyData] = await pool.query(`
    SELECT 
      year,
      SUM(emission_value) as total_emission
    FROM emissions
    GROUP BY year
    ORDER BY year
  `);
  
  // Total overall emission
  const [totalData] = await pool.query(`
    SELECT SUM(emission_value) as total_emission
    FROM emissions
  `);
  
  // Emission by state
  const [stateData] = await pool.query(`
    SELECT 
      s.state_name,
      SUM(e.emission_value) as total_emission
    FROM emissions e
    JOIN states s ON e.state_id = s.state_id
    GROUP BY s.state_id, s.state_name
    ORDER BY total_emission DESC
  `);
  
  // Emission by sector
  const [sectorData] = await pool.query(`
    SELECT 
      i.sector_name,
      SUM(e.emission_value) as total_emission
    FROM emissions e
    JOIN industry_sectors i ON e.sector_id = i.sector_id
    GROUP BY i.sector_id, i.sector_name
    ORDER BY total_emission DESC
  `);
  
  return {
    yearly: yearlyData,
    total: totalData[0].total_emission,
    byState: stateData,
    bySector: sectorData
  };
};

// Get state-level trends
export const getStateTrends = async (stateId) => {
  // Year-wise trend
  const [yearlyTrend] = await pool.query(`
    SELECT 
      year,
      SUM(emission_value) as total_emission
    FROM emissions
    WHERE state_id = ?
    GROUP BY year
    ORDER BY year
  `, [stateId]);
  
  // Sector-wise breakdown
  const [sectorBreakdown] = await pool.query(`
    SELECT 
      i.sector_name,
      SUM(e.emission_value) as total_emission
    FROM emissions e
    JOIN industry_sectors i ON e.sector_id = i.sector_id
    WHERE e.state_id = ?
    GROUP BY i.sector_id, i.sector_name
    ORDER BY total_emission DESC
  `, [stateId]);
  
  // State info
  const [stateInfo] = await pool.query(`
    SELECT * FROM states WHERE state_id = ?
  `, [stateId]);
  
  return {
    state: stateInfo[0],
    yearlyTrend,
    sectorBreakdown
  };
};

// Get sector-level trends
export const getSectorTrends = async (sectorId) => {
  // Year-wise trend
  const [yearlyTrend] = await pool.query(`
    SELECT 
      year,
      SUM(emission_value) as total_emission
    FROM emissions
    WHERE sector_id = ?
    GROUP BY year
    ORDER BY year
  `, [sectorId]);
  
  // State-wise breakdown
  const [stateBreakdown] = await pool.query(`
    SELECT 
      s.state_name,
      s.state_id,
      SUM(e.emission_value) as total_emission
    FROM emissions e
    JOIN states s ON e.state_id = s.state_id
    WHERE e.sector_id = ?
    GROUP BY s.state_id, s.state_name
    ORDER BY total_emission DESC
  `, [sectorId]);
  
  // Sector info
  const [sectorInfo] = await pool.query(`
    SELECT * FROM industry_sectors WHERE sector_id = ?
  `, [sectorId]);
  
  return {
    sector: sectorInfo[0],
    yearlyTrend,
    stateBreakdown
  };
};
