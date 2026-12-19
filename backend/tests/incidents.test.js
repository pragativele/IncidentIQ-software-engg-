const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../app');

let mongod;

const validIncident = (overrides = {}) => ({
  title: 'Login API returns 500',
  description: 'Users cannot log in after the last deploy',
  affectedService: 'auth-service',
  severity: 'High',
  repositoryUrl: 'https://github.com/example/auth-service',
  commitUrl: 'https://github.com/example/auth-service/commit/abc123',
  assignedEngineer: 'Asha',
  errorMessage: 'TypeError: cannot read property id of undefined',
  ...overrides
});

// Create an incident through the API and return the saved record
const createIncident = async (overrides = {}) => {
  const res = await request(app).post('/api/incidents').send(validIncident(overrides));
  expect(res.status).toBe(201);
  return res.body.data;
};

beforeAll(async () => {
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());
});

afterEach(async () => {
  // Start every test with an empty database
  const collections = await mongoose.connection.db.collections();
  for (const collection of collections) {
    await collection.deleteMany({});
  }
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});

describe('POST /api/incidents', () => {
  it('creates an incident with status Open', async () => {
    const res = await request(app).post('/api/incidents').send(validIncident());

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data._id).toBeDefined();
    expect(res.body.data.title).toBe('Login API returns 500');
    expect(res.body.data.status).toBe('Open');
  });

  it('rejects a request with missing required fields', async () => {
    const res = await request(app).post('/api/incidents').send({});

    expect(res.status).toBe(400);
    const fields = res.body.error.details.map(d => d.field);
    expect(fields).toEqual(expect.arrayContaining([
      'title', 'description', 'affectedService', 'repositoryUrl', 'commitUrl'
    ]));
  });

  it('rejects an unknown severity', async () => {
    const res = await request(app).post('/api/incidents').send(validIncident({ severity: 'Urgent' }));

    expect(res.status).toBe(400);
    expect(res.body.error.details.map(d => d.field)).toContain('severity');
  });

  it('rejects a repository URL that is not HTTP or HTTPS', async () => {
    const res = await request(app).post('/api/incidents').send(validIncident({ repositoryUrl: 'ftp://example.com/repo' }));

    expect(res.status).toBe(400);
    expect(res.body.error.details.map(d => d.field)).toContain('repositoryUrl');
  });
});

describe('GET /api/incidents', () => {
  it('returns all incidents', async () => {
    await createIncident({ title: 'First' });
    await createIncident({ title: 'Second' });

    const res = await request(app).get('/api/incidents');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(2);
  });

  it('filters by severity', async () => {
    await createIncident({ title: 'High one', severity: 'High' });
    await createIncident({ title: 'Low one', severity: 'Low' });

    const res = await request(app).get('/api/incidents?severity=High');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('High one');
  });

  it('filters by status', async () => {
    const incident = await createIncident({ title: 'Will be resolved' });
    await createIncident({ title: 'Stays open' });
    await request(app).patch(`/api/incidents/${incident._id}/status`).send({ status: 'Resolved' });

    const res = await request(app).get('/api/incidents?status=Open');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('Stays open');
  });

  it('searches title, description and service case-insensitively', async () => {
    await createIncident({ title: 'Database timeout' });
    await createIncident({ title: 'Unrelated', description: 'Nothing to see', affectedService: 'billing' });

    const res = await request(app).get('/api/incidents?search=DATABASE');

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('Database timeout');
  });

  it('treats regex characters in search text literally', async () => {
    await createIncident({ title: 'Cache (Redis) down' });
    await createIncident({ title: 'Something else' });

    const res = await request(app).get('/api/incidents?search=' + encodeURIComponent('('));

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].title).toBe('Cache (Redis) down');
  });

  it('rejects an unknown severity filter', async () => {
    const res = await request(app).get('/api/incidents?severity=Urgent');

    expect(res.status).toBe(400);
  });
});

describe('GET /api/incidents/:id', () => {
  it('returns the incident', async () => {
    const incident = await createIncident();

    const res = await request(app).get(`/api/incidents/${incident._id}`);

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe(incident.title);
  });

  it('returns 400 for an ID that is not a valid ObjectId', async () => {
    const res = await request(app).get('/api/incidents/not-an-id');

    expect(res.status).toBe(400);
  });

  it('returns 404 for an ID that does not exist', async () => {
    const res = await request(app).get(`/api/incidents/${new mongoose.Types.ObjectId()}`);

    expect(res.status).toBe(404);
    expect(res.body.error.message).toBe('Incident not found');
  });
});

describe('PUT /api/incidents/:id', () => {
  it('updates the incident', async () => {
    const incident = await createIncident();

    const res = await request(app)
      .put(`/api/incidents/${incident._id}`)
      .send({ title: 'Login API fixed', severity: 'Critical' });

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('Login API fixed');
    expect(res.body.data.severity).toBe('Critical');
  });

  it('rejects an empty title', async () => {
    const incident = await createIncident();

    const res = await request(app).put(`/api/incidents/${incident._id}`).send({ title: '' });

    expect(res.status).toBe(400);
  });

  it('returns 404 for an ID that does not exist', async () => {
    const res = await request(app)
      .put(`/api/incidents/${new mongoose.Types.ObjectId()}`)
      .send({ title: 'Does not matter' });

    expect(res.status).toBe(404);
  });
});

describe('PATCH /api/incidents/:id/status', () => {
  it('changes the status and records the history', async () => {
    const incident = await createIncident();

    const res = await request(app)
      .patch(`/api/incidents/${incident._id}/status`)
      .send({ status: 'Investigating' });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('Investigating');
    expect(res.body.data.statusHistory).toHaveLength(1);
    expect(res.body.data.statusHistory[0].previousStatus).toBe('Open');
    expect(res.body.data.statusHistory[0].newStatus).toBe('Investigating');
  });

  it('rejects an unknown status', async () => {
    const incident = await createIncident();

    const res = await request(app)
      .patch(`/api/incidents/${incident._id}/status`)
      .send({ status: 'Done' });

    expect(res.status).toBe(400);
  });
});

describe('investigation notes, root cause and resolution', () => {
  it('adds an investigation note', async () => {
    const incident = await createIncident();

    const res = await request(app)
      .post(`/api/incidents/${incident._id}/notes`)
      .send({ text: 'Checked the auth logs' });

    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(1);
    expect(res.body.data[0].text).toBe('Checked the auth logs');
  });

  it('rejects a note without text', async () => {
    const incident = await createIncident();

    const res = await request(app).post(`/api/incidents/${incident._id}/notes`).send({});

    expect(res.status).toBe(400);
  });

  it('sets the root cause', async () => {
    const incident = await createIncident();

    const res = await request(app)
      .put(`/api/incidents/${incident._id}/root-cause`)
      .send({ rootCause: 'Missing null check in token parser' });

    expect(res.status).toBe(200);
    expect(res.body.data.rootCause).toBe('Missing null check in token parser');
  });

  it('sets the resolution', async () => {
    const incident = await createIncident();

    const res = await request(app)
      .put(`/api/incidents/${incident._id}/resolution`)
      .send({ resolution: 'Added null check and redeployed' });

    expect(res.status).toBe(200);
    expect(res.body.data.resolution).toBe('Added null check and redeployed');
  });
});

describe('DELETE /api/incidents/:id', () => {
  it('deletes the incident', async () => {
    const incident = await createIncident();

    const res = await request(app).delete(`/api/incidents/${incident._id}`);
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    const after = await request(app).get(`/api/incidents/${incident._id}`);
    expect(after.status).toBe(404);
  });
});

describe('GET /api/incidents/stats', () => {
  it('counts incidents by status and severity', async () => {
    await createIncident({ severity: 'High' });
    const critical = await createIncident({ severity: 'Critical' });
    await request(app).patch(`/api/incidents/${critical._id}/status`).send({ status: 'Resolved' });

    const res = await request(app).get('/api/incidents/stats');

    expect(res.status).toBe(200);
    expect(res.body.data).toEqual({
      total: 2,
      open: 1,
      investigating: 0,
      resolved: 1,
      closed: 0,
      low: 0,
      medium: 0,
      high: 1,
      critical: 1
    });
  });

  it('returns zeros when there are no incidents', async () => {
    const res = await request(app).get('/api/incidents/stats');

    expect(res.status).toBe(200);
    expect(res.body.data.total).toBe(0);
    expect(res.body.data.open).toBe(0);
  });
});
