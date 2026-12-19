const Incident = require('../models/Incident');
const { SEVERITY_ENUM, STATUS_ENUM } = require('../src/constants');
const { handleValidationErrors } = require('../middleware/validation');

/**
 * Create a new incident
 */
exports.createIncident = async (req, res, next) => {
  try {
    const incidentData = req.body;
    
    // Create new incident instance
    const incident = new Incident(incidentData);
    
    const savedIncident = await incident.save();
    
    res.status(201).json({
      success: true,
      data: savedIncident
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get all incidents with optional filtering
 */
// Escape regex special characters so search text is matched literally
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

exports.getAllIncidents = async (req, res, next) => {
  try {
    const { severity, status, assignedEngineer, search } = req.query;
    
    let query = {};
    
    if (severity) query.severity = severity;
    if (status) query.status = status;
    if (assignedEngineer) query.assignedEngineer = assignedEngineer;
    if (search) {
      const pattern = escapeRegex(search);
      query.$or = [
        { title: { $regex: pattern, $options: 'i' } },
        { description: { $regex: pattern, $options: 'i' } },
        { affectedService: { $regex: pattern, $options: 'i' } }
      ];
    }
    
    const incidents = await Incident.find(query)
      .sort({ createdAt: -1 })
      .limit(50); // Limit for performance
    
    res.json({
      success: true,
      data: incidents
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get a single incident by ID
 */
exports.getIncident = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const incident = await Incident.findById(id);
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    res.json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update incident information (PUT)
 */
exports.updateIncident = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Status changes must go through PATCH /:id/status so the history is recorded
    if ('status' in updateData) {
      return res.status(400).json({
        success: false,
        error: { message: 'Use PATCH /api/incidents/:id/status to change status' }
      });
    }
    
    const incident = await Incident.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    res.json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Change incident status (PATCH)
 */
exports.changeStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Validate status is one of the allowed values
    if (!STATUS_ENUM.includes(status)) {
      return res.status(400).json({
        success: false,
        error: { message: 'Invalid status value' }
      });
    }
    
    // Get current status
    const incident = await Incident.findById(id);
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    // Add to status history
    incident.statusHistory.push({
      previousStatus: incident.status,
      newStatus: status,
      updatedAt: new Date()
    });
    
    // Update status
    incident.status = status;
    await incident.save();
    
    res.json({
      success: true,
      data: incident
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add investigation notes
 */
exports.addInvestigationNotes = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({
        success: false,
        error: { message: 'Note text is required' }
      });
    }
    
    const incident = await Incident.findById(id);
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    incident.investigationNotes.push({
      text,
      createdAt: new Date()
    });
    
    await incident.save();
    
    res.json({
      success: true,
      data: incident.investigationNotes
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Set root cause
 */
exports.setRootCause = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { rootCause } = req.body;
    
    if (!rootCause) {
      return res.status(400).json({
        success: false,
        error: { message: 'Root cause is required' }
      });
    }
    
    const incident = await Incident.findByIdAndUpdate(
      id,
      { rootCause },
      { new: true, runValidators: true }
    );
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    res.json({
      success: true,
      data: { rootCause: incident.rootCause }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Set resolution
 */
exports.setResolution = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { resolution } = req.body;
    
    if (!resolution) {
      return res.status(400).json({
        success: false,
        error: { message: 'Resolution is required' }
      });
    }
    
    const incident = await Incident.findByIdAndUpdate(
      id,
      { resolution },
      { new: true, runValidators: true }
    );
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    res.json({
      success: true,
      data: { resolution: incident.resolution }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete incident
 */
exports.deleteIncident = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const incident = await Incident.findByIdAndDelete(id);
    
    if (!incident) {
      return res.status(404).json({
        success: false,
        error: { message: 'Incident not found' }
      });
    }
    
    res.json({
      success: true,
      message: 'Incident deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};