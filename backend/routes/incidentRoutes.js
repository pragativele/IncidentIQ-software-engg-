const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incidentController');
const statsController = require('../controllers/statsController');
const {
  validateIncidentId,
  listIncidentsValidation,
  createIncidentValidation,
  updateIncidentValidation,
  updateStatusValidation,
  addNotesValidation,
  setRootCauseValidation,
  setResolutionValidation,
  handleValidationErrors
} = require('../middleware/validation');

// List incidents with filtering/searching
router.get('/', listIncidentsValidation, handleValidationErrors, incidentController.getAllIncidents);

// Dashboard statistics (defined before '/:id' so "stats" is not read as an incident ID)
router.get('/stats', statsController.getIncidentStats);

// Get single incident
router.get('/:id', validateIncidentId, handleValidationErrors, incidentController.getIncident);

// Create incident
router.post('/', createIncidentValidation, handleValidationErrors, incidentController.createIncident);

// Update incident (PUT)
router.put('/:id', validateIncidentId, updateIncidentValidation, handleValidationErrors, incidentController.updateIncident);

// Change incident status (PATCH)
router.patch('/:id/status', validateIncidentId, updateStatusValidation, handleValidationErrors, incidentController.changeStatus);

// Add investigation notes
router.post('/:id/notes', validateIncidentId, addNotesValidation, handleValidationErrors, incidentController.addInvestigationNotes);

// Set root cause
router.put('/:id/root-cause', validateIncidentId, setRootCauseValidation, handleValidationErrors, incidentController.setRootCause);

// Set resolution
router.put('/:id/resolution', validateIncidentId, setResolutionValidation, handleValidationErrors, incidentController.setResolution);

// Delete incident
router.delete('/:id', validateIncidentId, handleValidationErrors, incidentController.deleteIncident);

module.exports = router;