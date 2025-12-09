import express from 'express';
import * as emissionController from '../controllers/emissionController.js';

const router = express.Router();

// States
router.get('/states', emissionController.getStates);

// Sectors
router.get('/sectors', emissionController.getSectors);

// Emissions
router.get('/emissions', emissionController.getEmissions);

// India summary
router.get('/emissions/india', emissionController.getIndiaSummary);

// State trends
router.get('/emissions/trends/state/:state_id', emissionController.getStateTrends);

// Sector trends
router.get('/emissions/trends/sector/:sector_id', emissionController.getSectorTrends);

export default router;
