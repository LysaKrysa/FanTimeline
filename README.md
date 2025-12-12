# Fan Timeline

A modern web application for music enthusiasts to log, track, and share their concert and festival experiences.

## Features

- **Profile Management**: Create and customize your music profile
- **Artist Tracking**: Keep track of your favorite artists and their performances
- **Event Logging**: Log concerts and festivals you've attended or want to attend
- **Setlist Management**: Record setlists from performances
- **Social Sharing**: Create and share posts about your music experiences with photos and videos
- **Statistics**: View insights about your music attendance and preferences
- **Local Storage**: All data is stored locally in your browser

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom animations
- **UI Components**: ShadCN/UI (Radix UI primitives)
- **State Management**: React hooks with local storage
- **Routing**: React Router DOM
- **Forms**: React Hook Form with Zod validation
- **Data Fetching**: TanStack Query
- **Icons**: Lucide React
- **Charts**: Recharts
- **Backend Ready**: Supabase integration prepared for future cloud features

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm, yarn, or bun package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd my-gig-log
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   bun install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   bun run dev
   ```

4. Open [http://localhost:8080](http://localhost:8080) in your browser.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run build:dev` - Build the project in development mode
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint for code linting

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # ShadCN/UI components
│   └── ...             # Feature-specific components
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations
│   └── supabase/       # Supabase client and types
├── lib/                # Utility functions
├── pages/              # Page components
├── types/              # TypeScript type definitions
└── ...
```

## Environment Variables

To enable Supabase features (future use), create a `.env.local` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a pull request

## License

This project is private and not licensed for public use.

## Future Plans

- Cloud synchronization with Supabase
- Social features for connecting with other music fans
- Advanced analytics and insights
- Mobile app version
- Integration with music streaming services</content>
<parameter name="filePath">d:\ME\my-gig-log\README.md
