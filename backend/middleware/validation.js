const { body, param, query, validationResult } = require('express-validator');
const { SEVERITY_ENUM, STATUS_ENUM } = require('../src/constants');

/**
 * Validation result handler - returns 400 if errors exist
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Validation failed',
        details: errors.array().map(e => ({ field: e.path, message: e.msg }))
      }
    });
  }
  next();
};

/**
 * Validation rules for creating an incident
 */
const createIncidentValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('affectedService')
    .trim()
    .notEmpty().withMessage('Affected service is required')
    .isLength({ max: 100 }).withMessage('Affected service cannot exceed 100 characters'),
  body('severity')
    .isIn(SEVERITY_ENUM).withMessage(`Severity must be one of: ${SEVERITY_ENUM.join(', ')}`),
  body('repositoryUrl')
    .trim()
    .notEmpty().withMessage('Repository URL is required')
    .isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Repository URL must be a valid HTTP/HTTPS URL'),
  body('commitUrl')
    .trim()
    .notEmpty().withMessage('Commit URL is required')
    .isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Commit URL must be a valid HTTP/HTTPS URL'),
  body('assignedEngineer')
    .optional()
    .trim(),
  body('errorMessage')
    .optional()
    .trim(),
  handleValidationErrors
];

/**
 * Validation rules for updating an incident
 */
const updateIncidentValidation = [
  body('title')
    .optional()
    .trim()
    .notEmpty().withMessage('Title cannot be empty')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .notEmpty().withMessage('Description cannot be empty')
    .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('affectedService')
    .optional()
    .trim()
    .notEmpty().withMessage('Affected service cannot be empty')
    .isLength({ max: 100 }).withMessage('Affected service cannot exceed 100 characters'),
  body('severity')
    .optional()
    .isIn(SEVERITY_ENUM).withMessage(`Severity must be one of: ${SEVERITY_ENUM.join(', ')}`),
  body('repositoryUrl')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Repository URL must be a valid HTTP/HTTPS URL'),
  body('commitUrl')
    .optional()
    .trim()
    .isURL({ protocols: ['http', 'https'], require_protocol: true }).withMessage('Commit URL must be a valid HTTP/HTTPS URL'),
  body('assignedEngineer')
    .optional()
    .trim(),
  body('errorMessage')
    .optional()
    .trim(),
  handleValidationErrors
];

/**
 * Validation rules for updating incident status
 */
const updateStatusValidation = [
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(STATUS_ENUM).withMessage(`Status must be one of: ${STATUS_ENUM.join(', ')}`),
  handleValidationErrors
];

/**
 * Validation rules for adding investigation notes
 */
const addNotesValidation = [
  body('text')
    .trim()
    .notEmpty().withMessage('Note text is required'),
  handleValidationErrors
];

/**
 * Validation rules for setting root cause
 */
const setRootCauseValidation = [
  body('rootCause')
    .trim()
    .notEmpty().withMessage('Root cause is required'),
  handleValidationErrors
];

/**
 * Validation rules for setting resolution
 */
const setResolutionValidation = [
  body('resolution')
    .trim()
    .notEmpty().withMessage('Resolution is required'),
  handleValidationErrors
];

/**
 * Validation for incident ID parameter
 */
const validateIncidentId = [
  param('id').isMongoId().withMessage('Invalid incident ID'),
  handleValidationErrors
];

/**
 * Validation for query parameters on list endpoint
 */
const listIncidentsValidation = [
  query('severity')
    .optional()
    .isIn(SEVERITY_ENUM).withMessage(`Severity must be one of: ${SEVERITY_ENUM.join(', ')}`),
  query('status')
    .optional()
    .isIn(STATUS_ENUM).withMessage(`Status must be one of: ${STATUS_ENUM.join(', ')}`),
  query('assignedEngineer')
    .optional()
    .trim(),
  query('search')
    .optional()
    .trim(),
  handleValidationErrors
];

module.exports = {
  createIncidentValidation,
  updateIncidentValidation,
  updateStatusValidation,
  addNotesValidation,
  setRootCauseValidation,
  setResolutionValidation,
  validateIncidentId,
  listIncidentsValidation,
  handleValidationErrors
};