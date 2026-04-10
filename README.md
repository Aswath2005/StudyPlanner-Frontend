# Study Planner Frontend

A modern, AI-powered study planner and timetable generator built with Next.js 14.

## Features

- 📚 **Subject Management** - Add, edit, and organize subjects with difficulty levels
- 📅 **AI Timetable Generator** - Automatically generate optimized study schedules
- 🎯 **Drag & Drop Editor** - Customize your timetable with an intuitive interface
- 📊 **Progress Tracking** - Monitor study progress with interactive charts
- ✨ **AI Notes Summary** - Upload notes and get AI-generated summaries
- 🎨 **Modern UI** - Clean, responsive design with smooth animations

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** TailwindCSS
- **UI Components:** ShadCN UI
- **State Management:** Zustand
- **Data Fetching:** React Query
- **Drag & Drop:** dnd-kit
- **Charts:** Recharts
- **Animations:** Framer Motion
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd StudyPlanner-Frontend-1
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js 14 App Router pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard page
│   ├── subjects/          # Subject management
│   ├── timetable/         # Timetable generation & editing
│   ├── progress/          # Progress tracking
│   └── notes/             # Notes upload & summary
├── components/            # React components
│   ├── ui/               # ShadCN UI components
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── SubjectCard.tsx
│   ├── TimetableGrid.tsx
│   ├── ProgressChart.tsx
│   ├── FileUploadCard.tsx
│   └── SummaryViewer.tsx
├── store/                # Zustand state management
├── lib/                  # Utility functions & API calls
└── providers/            # React Query provider
```

## Pages

- `/` - Landing page with feature highlights
- `/auth/login` - User login
- `/auth/register` - User registration
- `/dashboard` - Main dashboard with overview
- `/subjects` - Manage subjects
- `/timetable/generate` - Generate AI timetable
- `/timetable/editor` - Edit timetable with drag & drop
- `/progress` - Track study progress
- `/notes/upload` - Upload notes for AI summarization

## API Integration

The frontend is currently set up with placeholder API functions. To connect to your backend:

1. Update `NEXT_PUBLIC_API_URL` in `.env.local`
2. Replace placeholder functions in `src/lib/api.ts` with actual API calls
3. Add authentication headers using the token from Zustand store

## State Management

Global state is managed with Zustand and includes:
- User authentication (user, token)
- Subjects list
- Timetable data
- Progress tracking
- Notes summary

State persists in localStorage automatically.

## Building for Production

```bash
npm run build
npm start
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## License

MIT License - feel free to use this project for learning and development.

## Support

For issues and questions, please open an issue on GitHub.