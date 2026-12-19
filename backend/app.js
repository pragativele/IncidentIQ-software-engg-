const express = require('express');
const cors = require('cors');
const router = require('./routes/incidentRoutes');

// Express app without starting the server or connecting to the database,
// so tests can import it directly.
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/incidents', router);

// Root route
app.get('/', (req, res) => {
  res.send('IncidentIQ API is running');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: { message: 'Internal Server Error' } });
});

module.exports = app;
