import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// ==================== AUTH ROUTES ====================

// Register user
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, firstName, lastName, role, companyName } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user into database
    const result = await pool.query(
      `INSERT INTO users (email, password_hash, first_name, last_name, role, company_name)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, email, first_name, last_name, role, company_name, created_at`,
      [email, hashedPassword, firstName || null, lastName || null, role, companyName || null]
    );

    const user = result.rows[0];
    res.status(201).json({
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
      companyName: user.company_name,
      joinedAt: user.created_at,
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Email already exists' });
    }
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login user
app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Find user
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Compare passwords
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
      companyName: user.company_name,
      joinedAt: user.created_at,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ==================== TICKETS ROUTES ====================

// Get all tickets (with optional filtering)
app.get('/api/tickets', async (req: Request, res: Response) => {
  try {
    const { clientName } = req.query;
    let query = 'SELECT * FROM tickets ORDER BY created_at DESC';
    let params: any[] = [];

    if (clientName) {
      query = 'SELECT * FROM tickets WHERE client = $1 ORDER BY created_at DESC';
      params = [clientName];
    }

    const result = await pool.query(query, params);
    res.json(result.rows.map(row => ({
      id: row.id,
      title: row.title,
      client: row.client,
      region: row.region,
      type: row.type,
      description: row.description,
      status: row.status,
      createdAt: row.created_at,
      hub: row.hub,
    })));
  } catch (error) {
    console.error('Get tickets error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create ticket
app.post('/api/tickets', async (req: Request, res: Response) => {
  try {
    const { title, client, region, type, description, hub } = req.body;

    if (!title || !client || !region || !type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO tickets (title, client, region, type, description, hub, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'Pending')
       RETURNING id, title, client, region, type, description, status, created_at, hub`,
      [title, client, region, type, description || '', hub || '']
    );

    const ticket = result.rows[0];
    res.status(201).json({
      id: ticket.id,
      title: ticket.title,
      client: ticket.client,
      region: ticket.region,
      type: ticket.type,
      description: ticket.description,
      status: ticket.status,
      createdAt: ticket.created_at,
      hub: ticket.hub,
    });
  } catch (error) {
    console.error('Create ticket error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update ticket status
app.patch('/api/tickets/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status required' });
    }

    const result = await pool.query(
      'UPDATE tickets SET status = $1 WHERE id = $2 RETURNING *',
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Ticket not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update ticket error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ==================== JOBS ROUTES ====================

// Get all jobs
app.get('/api/jobs', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT * FROM jobs ORDER BY created_at DESC'
    );
    res.json(result.rows.map(row => ({
      id: row.id,
      title: row.title,
      company: row.company,
      type: row.type,
      location: row.location,
      rate: row.rate,
      tags: row.tags,
      posted: row.created_at,
    })));
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create job
app.post('/api/jobs', async (req: Request, res: Response) => {
  try {
    const { title, company, type, location, rate, tags } = req.body;

    if (!title || !company || !type || !location) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO jobs (title, company, type, location, rate, tags)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [title, company, type, location, rate || '', tags || []]
    );

    const job = result.rows[0];
    res.status(201).json({
      id: job.id,
      title: job.title,
      company: job.company,
      type: job.type,
      location: job.location,
      rate: job.rate,
      tags: job.tags,
      posted: job.created_at,
    });
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ==================== JOB APPLICATIONS ROUTES ====================

// Apply to job
app.post('/api/job-applications', async (req: Request, res: Response) => {
  try {
    const { jobId, userId } = req.body;

    if (!jobId || !userId) {
      return res.status(400).json({ error: 'Job ID and User ID required' });
    }

    const result = await pool.query(
      `INSERT INTO job_applications (job_id, user_id)
       VALUES ($1, $2)
       ON CONFLICT (job_id, user_id) DO NOTHING
       RETURNING *`,
      [jobId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ error: 'Already applied to this job' });
    }

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Job application error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user's job applications
app.get('/api/job-applications/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const result = await pool.query(
      'SELECT job_id FROM job_applications WHERE user_id = $1',
      [userId]
    );
    res.json(result.rows.map(row => row.job_id));
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ==================== CLIENTS ROUTES ====================

// Get all clients
app.get('/api/clients', async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT id, email, first_name, last_name, company_name, created_at FROM users WHERE role = \'client\''
    );
    res.json(result.rows.map(row => ({
      id: row.id,
      email: row.email,
      firstName: row.first_name,
      lastName: row.last_name,
      companyName: row.company_name,
      joinedAt: row.created_at,
    })));
  } catch (error) {
    console.error('Get clients error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err: any, req: Request, res: Response) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
