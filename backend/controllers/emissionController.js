import * as emissionService from '../services/emissionService.js';

// Get all states
export const getStates = async (req, res) => {
  try {
    const states = await emissionService.getAllStates();
    res.json({
      success: true,
      data: states
    });
  } catch (error) {
    console.error('Error fetching states:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch states',
      error: error.message
    });
  }
};

// Get all sectors
export const getSectors = async (req, res) => {
  try {
    const sectors = await emissionService.getAllSectors();
    res.json({
      success: true,
      data: sectors
    });
  } catch (error) {
    console.error('Error fetching sectors:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sectors',
      error: error.message
    });
  }
};

// Get emissions with filters
export const getEmissions = async (req, res) => {
  try {
    const filters = {
      state_id: req.query.state_id,
      sector_id: req.query.sector_id,
      year: req.query.year
    };
    
    const emissions = await emissionService.getEmissions(filters);
    res.json({
      success: true,
      data: emissions,
      count: emissions.length
    });
  } catch (error) {
    console.error('Error fetching emissions:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch emissions',
      error: error.message
    });
  }
};

// Get India-level summary
export const getIndiaSummary = async (req, res) => {
  try {
    const summary = await emissionService.getIndiaSummary();
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    console.error('Error fetching India summary:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch India summary',
      error: error.message
    });
  }
};

// Get state trends
export const getStateTrends = async (req, res) => {
  try {
    const { state_id } = req.params;
    const trends = await emissionService.getStateTrends(state_id);
    
    if (!trends.state) {
      return res.status(404).json({
        success: false,
        message: 'State not found'
      });
    }
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Error fetching state trends:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch state trends',
      error: error.message
    });
  }
};

// Get sector trends
export const getSectorTrends = async (req, res) => {
  try {
    const { sector_id } = req.params;
    const trends = await emissionService.getSectorTrends(sector_id);
    
    if (!trends.sector) {
      return res.status(404).json({
        success: false,
        message: 'Sector not found'
      });
    }
    
    res.json({
      success: true,
      data: trends
    });
  } catch (error) {
    console.error('Error fetching sector trends:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch sector trends',
      error: error.message
    });
  }
};
