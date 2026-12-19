const mongoose = require('mongoose');
const { SEVERITY_ENUM, STATUS_ENUM } = require('../src/constants');

const investigationNoteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const statusHistorySchema = new mongoose.Schema(
  {
    previousStatus: { type: String, required: true, enum: STATUS_ENUM },
    newStatus: { type: String, required: true, enum: STATUS_ENUM },
    updatedAt: { type: Date, default: Date.now }
  },
  { _id: false }
);

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    affectedService: {
      type: String,
      required: [true, 'Affected service is required'],
      trim: true,
      maxlength: [100, 'Affected service cannot exceed 100 characters']
    },
    severity: {
      type: String,
      required: [true, 'Severity is required'],
      enum: {
        values: SEVERITY_ENUM,
        message: 'Severity must be one of: Low, Medium, High, Critical'
      }
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: {
        values: STATUS_ENUM,
        message: 'Status must be one of: Open, Investigating, Resolved, Closed'
      },
      default: 'Open'
    },
    errorMessage: {
      type: String,
      trim: true
    },
    repositoryUrl: {
      type: String,
      required: [true, 'Repository URL is required'],
      validate: {
        validator: v => /^https?:\/\/.+/.test(v),
        message: 'Repository URL must be a valid HTTP/HTTPS URL'
      }
    },
    commitUrl: {
      type: String,
      required: [true, 'Commit URL is required'],
      validate: {
        validator: v => /^https?:\/\/.+/.test(v),
        message: 'Commit URL must be a valid HTTP/HTTPS URL'
      }
    },
    assignedEngineer: {
      type: String,
      trim: true
    },
    investigationNotes: {
      type: [investigationNoteSchema],
      default: []
    },
    rootCause: {
      type: String,
      trim: true
    },
    resolution: {
      type: String,
      trim: true
    },
    statusHistory: {
      type: [statusHistorySchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Incident', incidentSchema);