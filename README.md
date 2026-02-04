# Alert Management System

A modern web application for managing and storing alerts using Vite and Supabase.

## Features

- ✅ Create alerts with title, message, and severity levels
- ✅ View all active alerts in real-time
- ✅ Delete alerts (soft delete - marks as deleted)
- ✅ Responsive design with dark/light mode support
- ✅ Supabase integration for data persistence
- ✅ Severity-based color coding (Low, Medium, High, Critical)

## Tech Stack

- **Frontend**: Vanilla JavaScript with Vite
- **Database**: Supabase (PostgreSQL)
- **Styling**: CSS with responsive design
- **Deployment**: Ready for Vercel, Netlify, or similar platforms

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd alert-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings > API to get your project URL and anonymous key
3. Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the database migration

In your Supabase dashboard, go to the SQL Editor and run the migration file:
`supabase/migrations/001_create_alerts_table.sql`

This will create:
- The `alerts` table with proper schema
- Indexes for performance
- Row Level Security (RLS) policies
- Automatic timestamp updates

### 5. Start the development server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Usage

1. **Create Alert**: Fill out the form with title, message, and severity level
2. **View Alerts**: All active alerts are displayed below the form
3. **Delete Alert**: Click the delete button on any alert to remove it

## Database Schema

The `alerts` table includes:
- `id` (UUID) - Primary key
- `title` (TEXT) - Alert title
- `message` (TEXT) - Alert description
- `severity` (TEXT) - One of: low, medium, high, critical
- `status` (TEXT) - One of: active, resolved, deleted
- `created_at` (TIMESTAMP) - Auto-generated
- `updated_at` (TIMESTAMP) - Auto-updated

## Development

### Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Project Structure
```
├── index.html          # Main HTML file
├── main.js            # JavaScript application logic
├── style.css          # Styling
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration
└── supabase/
    └── migrations/    # Database migration files
```

## Security Features

- Row Level Security (RLS) enabled on the alerts table
- HTML escaping to prevent XSS attacks
- Environment variables for sensitive configuration
- Soft deletes (alerts marked as deleted, not removed)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).