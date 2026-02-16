# DeskNet User Data Persistence Setup

This document explains how to set up and run the DeskNet application with backend database persistence using Neon PostgreSQL.

## Architecture Overview

The application now consists of:

1. **Frontend** - React + Vite app (running on port 3000 by default)
2. **Backend** - Express.js server (running on port 3001)
3. **Database** - Neon PostgreSQL (connected via DATABASE_URL)

## Database Schema

The following tables have been created:

### `users` table
Stores user account information including engineers and clients.

```sql
- id: UUID primary key
- email: String (unique)
- password_hash: String (bcrypt hashed)
- first_name: String
- last_name: String
- role: String (engineer | client | admin)
- company_name: String (for clients)
- created_at: Timestamp
```

### `tickets` table
Stores support tickets created by clients.

```sql
- id: UUID primary key
- title: String
- client: String
- region: String
- type: String
- description: String
- status: String (Pending | In Progress | Completed)
- hub: String
- created_at: Timestamp
```

### `jobs` table
Stores job listings posted by the platform.

```sql
- id: Serial primary key
- title: String
- company: String
- type: String
- location: String
- rate: String
- tags: String array
- created_at: Timestamp
```

### `job_applications` table
Tracks engineer applications to jobs.

```sql
- id: UUID primary key
- job_id: Integer (foreign key)
- user_id: UUID (foreign key)
- created_at: Timestamp
- Unique constraint on (job_id, user_id)
```

### `clients` table
Stores client company information.

```sql
- id: UUID primary key
- company_name: String
- contact_email: String
- created_at: Timestamp
```

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in the project root:

```bash
DATABASE_URL=postgresql://[user]:[password]@[host]:[port]/[database]
PORT=3001
REACT_APP_API_URL=http://localhost:3001/api
```

Get your `DATABASE_URL` from your Neon dashboard.

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 3. Run the Application

In development mode, you'll need to run both the frontend and backend:

**Terminal 1 - Start the Vite development server (Frontend):**
```bash
npm run dev
```

**Terminal 2 - Start the Express server (Backend):**
```bash
npm run dev:server
```

The frontend will be available at `http://localhost:5173` and the API at `http://localhost:3001/api`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login an existing user

### Tickets
- `GET /api/tickets` - Get all tickets (optional: ?clientName=X to filter)
- `POST /api/tickets` - Create a new ticket
- `PATCH /api/tickets/:id` - Update ticket status

### Jobs
- `GET /api/jobs` - Get all jobs
- `POST /api/jobs` - Create a new job

### Job Applications
- `POST /api/job-applications` - Apply to a job
- `GET /api/job-applications/:userId` - Get user's applications

### Clients
- `GET /api/clients` - Get all registered clients

## How Data Persistence Works

### User Registration
When a user signs up via the signup form:
1. Frontend sends email, password, and user details to `/api/auth/register`
2. Backend hashes the password using bcrypt
3. User is stored in the `users` table
4. Backend returns user ID and profile information

### Login
When a user logs in:
1. Frontend sends email and password to `/api/auth/login`
2. Backend retrieves user from database and verifies password
3. User session is established with their profile data

### Tickets
When a client logs a ticket:
1. Frontend calls `/api/tickets` with ticket details
2. Backend creates entry in `tickets` table
3. Tickets are displayed in the admin portal and client portal

### Jobs
When jobs are posted (admin):
1. Frontend calls `/api/jobs` with job details
2. Backend stores in `jobs` table
3. Engineers can view and apply to jobs

## Deployment

For production deployment (e.g., on Vercel):

1. Build the frontend:
   ```bash
   npm run build
   ```

2. Deploy to Vercel with both frontend and backend configured

3. Set environment variables in Vercel dashboard:
   - `DATABASE_URL` - Your Neon connection string
   - `REACT_APP_API_URL` - Your deployed API URL

## Features Implemented

✅ User registration with password hashing
✅ User login with authentication
✅ User profile persistence
✅ Ticket creation and management
✅ Job listings storage
✅ Job applications tracking
✅ Client list retrieval
✅ Error handling and validation
✅ CORS support for cross-origin requests

## Security Notes

- Passwords are hashed using bcrypt with 10 salt rounds
- All API endpoints should be secured with authentication tokens in production
- Consider implementing JWT tokens for stateless authentication
- Validate all user inputs on the backend
- Use HTTPS in production
- Implement rate limiting to prevent brute force attacks

## Troubleshooting

### Database connection errors
- Verify `DATABASE_URL` is correct in your `.env` file
- Check that your Neon database is active
- Ensure your IP is whitelisted in Neon settings

### API not responding
- Ensure the Express server is running on port 3001
- Check that `REACT_APP_API_URL` in frontend matches your API URL
- Check browser console for CORS errors

### Login/Signup not working
- Verify backend server is running
- Check browser network tab for API response
- Ensure database tables exist (run init-db.sql migration)

## Next Steps

1. Implement JWT token authentication for stateless sessions
2. Add more validation and error handling
3. Implement pagination for large datasets
4. Add file upload support for CVs and profile pictures
5. Create admin dashboard with analytics
6. Set up automated backups for production database
