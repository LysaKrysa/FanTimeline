# Fan Timeline 📄
![Fan Timeline](./Assets/Banner.png)

[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-Build-purple.svg)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-Styling-38bdf8.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Fan Timeline is a modern web application for music fans to log, track, and revisit their concert and festival experiences.  
Built with a clean UI, local-first storage, and future-ready cloud integration.
This app is built for individual, private use. All data is stored locally on the device, with no account system or cross-device synchronization. 
Events created on one device remain exclusive to that device.

---

## Features ✨

- **Profile Management**: Create and customize your personal music profile  
- **Artist Tracking**: Track your favorite artists and live performances  
- **Event Logging**: Log concerts and festivals you’ve attended or upcoming ones that you plan to attend  
- **Setlist Management**: Save and revisit setlists from shows  
- **Media Sharing**: Attach photos and videos to your events  
- **Statistics & Insights**: Visualize attendance history and preferences  
- **Local Storage**: All data is stored locally in your browser  
- **Backend Ready**: Supabase integration prepared for future features  

---

## Tech Stack 🧱

- **Frontend**: React 18 + TypeScript  
- **Build Tool**: Vite  
- **Styling**: Tailwind CSS with custom animations  
- **UI Components**: ShadCN/UI (Radix UI primitives)  
- **State Management**: React hooks + Local Storage  
- **Routing**: React Router DOM  
- **Forms**: React Hook Form + Zod  
- **Data Fetching**: TanStack Query  
- **Icons**: Lucide React  
- **Charts**: Recharts  
- **Backend (Optional)**: Supabase (future cloud sync)  

---

## Installation 🛠️

1. Clone the repository:
```bash
git clone https://github.com/LysaKrysa/FanTimeline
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

4. Open in your browser:
```
http://localhost:8080
```

---

## Usage 📖

1. Launch the app locally  
2. Create your music profile  
3. Add artists, concerts, and festivals  
4. Log setlists and attach media  
5. Explore statistics and past events  

---

## Available Scripts ⚙️

- `npm run dev` — Start development server  
- `npm run build` — Build for production  
- `npm run build:dev` — Development build  
- `npm run preview` — Preview production build  
- `npm run lint` — Run ESLint  

---

## File Structure 📂

```plaintext
src/
├── components/          # Reusable UI components
│   ├── ui/             # ShadCN/UI components
│   └── ...
├── hooks/              # Custom React hooks
├── integrations/       # External integrations
│   └── supabase/       # Supabase client and types
├── lib/                # Utility functions
├── pages/              # Route-based pages
├── types/              # TypeScript definitions
└── ...
```

---

## Environment Variables 🔐

To enable Supabase features (future use), create a `.env` file:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

---

## Screenshots 🖼️

| Event Tab | Event | Event Log |
|----------|-------|-----------|
| ![EventTab](./Assets/EventTab.png) | ![Event](./Assets/Event.png) | ![EventLog](./Assets/EventLog.png) |

| Profile | Stats | Artist |
|--------|-------|--------|
| ![Profile](./Assets/Profile.png) | ![Stats](./Assets/Stats.png) | ![Artist](./Assets/Artist.png) |

| Posts |
|-------|
| ![Posts](./Assets/Posts.png) |



---

## License 📝

This project is licensed under the [MIT License](LICENSE)
