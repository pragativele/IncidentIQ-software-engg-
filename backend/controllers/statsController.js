const Incident = require('../models/Incident');
const { SEVERITY_ENUM, STATUS_ENUM } = require('../src/constants');

/**
 * Turn aggregation rows ({ _id, count }) into a map with every allowed value,
 * so values with no incidents still appear as 0.
 */
const countsFor = (rows, allowedValues) => {
  const counts = Object.fromEntries(allowedValues.map(value => [value, 0]));
  rows.forEach(row => {
    if (Object.prototype.hasOwnProperty.call(counts, row._id)) {
      counts[row._id] = row.count;
    }
  });
  return counts;
};

/**
 * Dashboard statistics, calculated from the incidents stored in the database.
 * GET /api/incidents/stats
 */
exports.getIncidentStats = async (req, res, next) => {
  try {
    const [statusRows, severityRows, total] = await Promise.all([
      Incident.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Incident.aggregate([{ $group: { _id: '$severity', count: { $sum: 1 } } }]),
      Incident.countDocuments()
    ]);

    const byStatus = countsFor(statusRows, STATUS_ENUM);
    const bySeverity = countsFor(severityRows, SEVERITY_ENUM);

    res.json({
      success: true,
      data: {
        total,
        open: byStatus.Open,
        investigating: byStatus.Investigating,
        resolved: byStatus.Resolved,
        closed: byStatus.Closed,
        low: bySeverity.Low,
        medium: bySeverity.Medium,
        high: bySeverity.High,
        critical: bySeverity.Critical
      }
    });
  } catch (error) {
    next(error);
  }
};
