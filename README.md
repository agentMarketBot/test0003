# Alert Management System

A modern web application for creating, managing, and tracking alerts with Supabase backend integration.

## Features

- **Create Alerts**: Add new alerts with title, message, and severity levels (low, medium, high, critical)
- **Alert Management**: View all alerts with real-time updates
- **Status Management**: Resolve, dismiss, or reactivate alerts
- **Severity Levels**: Visual indicators for different alert priorities
- **Persistent Storage**: All alerts stored securely in Supabase database
- **Real-time Updates**: Automatic refresh and synchronization
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

- **Frontend**: Vanilla JavaScript with Vite build tool
- **Database**: Supabase (PostgreSQL with real-time subscriptions)
- **Styling**: Modern CSS with responsive design
- **Authentication**: Supabase Auth (ready for future implementation)

## Setup Instructions

### Prerequisites

- Node.js (v16 or later)
- A Supabase account and project

### 1. Clone and Install

```bash
git clone <repository-url>
cd alert-app
npm install
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Copy your project URL and anon key
3. Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

4. Update `.env` with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Migration

Run the migration file in your Supabase SQL editor:

```sql
-- Copy and execute the contents of supabase/migrations/001_create_alerts_table.sql
```

This will create:
- `alerts` table with proper schema
- Row Level Security (RLS) policies
- Indexes for performance
- Automatic timestamp triggers

### 4. Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### 5. Production Build

```bash
npm run build
npm run preview
```

## Database Schema

The `alerts` table includes:

- `id` (UUID, primary key)
- `title` (VARCHAR, required)
- `message` (TEXT, required)
- `severity` (ENUM: low, medium, high, critical)
- `status` (ENUM: active, resolved, dismissed)
- `created_at` (TIMESTAMP, auto-generated)
- `updated_at` (TIMESTAMP, auto-updated)
- `resolved_at` (TIMESTAMP, set when resolved)

## API Usage

The application uses the `AlertService` class for database operations:

```javascript
// Create an alert
await AlertService.createAlert({
  title: "System Error",
  message: "Database connection failed",
  severity: "high"
})

// Get all alerts
const result = await AlertService.getAllAlerts()

// Update alert status
await AlertService.updateAlertStatus(alertId, "resolved")

// Delete an alert
await AlertService.deleteAlert(alertId)
```

## Security Features

- Row Level Security (RLS) enabled
- Environment-based configuration
- SQL injection protection through Supabase client
- Input sanitization and validation

## Future Enhancements

- User authentication and authorization
- Email/SMS notifications
- Alert filtering and search
- Dashboard analytics
- API endpoints for external integrations
- Bulk operations
- Export functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License
