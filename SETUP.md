# Rick and Morty Character Explorer - React SPA

A pure React SPA (Single Page Application) built for Node 16+. No Next.js, no build complexity.

## Requirements

- Node.js 16.17.0 or higher
- npm or yarn package manager

## Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Start the development server:
\`\`\`bash
npm start
\`\`\`

The app will open at `http://localhost:3000`

## Building for Production

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build in the `build/` directory.

## Features

- **Character Search & Filtering**: Search by name, filter by status and species
- **Infinite Scroll**: Accumulated pagination (20, 40, 60... items)
- **Auto-Refresh Timer**: 30-second countdown with pause/resume controls
- **Recently Viewed**: Stores last 5 viewed characters in localStorage
- **Error Handling**: Graceful error messages with retry logic
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **Performance**: React.memo, useMemo, useCallback throughout

## Project Structure

\`\`\`
src/
├── components/          # Reusable UI components
│   ├── CharacterCard.tsx
│   ├── CharacterFilters.tsx
│   ├── CharacterList.tsx
│   ├── CharacterSkeleton.tsx
│   ├── ErrorAlert.tsx
│   ├── ErrorBoundary.tsx
│   ├── RecentlyViewed.tsx
│   └── RefreshTimer.tsx
├── hooks/              # Custom React hooks
│   ├── useCharacters.ts
│   ├── useDebounce.ts
│   ├── useLocalStorage.ts
│   ├── useRecentlyViewed.ts
│   └── useTimer.ts
├── lib/                # Utilities and types
│   ├── api-client.ts
│   └── types.ts
├── App.tsx             # Main app component
├── index.tsx           # React entry point
└── index.css           # Global styles
\`\`\`

## API Integration

Uses the Rick and Morty API (https://rickandmortyapi.com/api)

- No authentication required
- CORS-friendly
- Public data only

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 14+, Android Chrome

## Custom Hooks

### useCharacters
Main hook for fetching, filtering, and paginating characters.

\`\`\`typescript
const {
  characters,
  isLoading,
  error,
  filters,
  sortOrder,
  setFilters,
  setSortOrder,
  loadMore,
  refetch,
} = useCharacters({ initialPage: 1, pageSize: 20 });
\`\`\`

### useDebounce
Custom 300ms debounce without external libraries.

\`\`\`typescript
const debouncedValue = useDebounce(searchInput, 300);
\`\`\`

### useTimer
Auto-refresh countdown timer with pause/resume.

\`\`\`typescript
const { seconds, isRunning, pause, resume, reset } = useTimer({
  initialSeconds: 30,
  onComplete: () => console.log('Refresh!'),
});
\`\`\`

### useLocalStorage
Persistent state using browser localStorage.

\`\`\`typescript
const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recentlyViewed', []);
\`\`\`

### useRecentlyViewed
Manages recently viewed characters with max 5 limit.

\`\`\`typescript
const { recentlyViewed, addRecentCharacter } = useRecentlyViewed();
\`\`\`

## Key Features Implementation

### Accumulated Pagination
Characters accumulate (20, 40, 60...) instead of replacing. Implemented via:
- Intersection Observer for efficient scroll detection
- Accumulated state updates in useCharacters hook

### Debounced Search
300ms debounce without external libraries:
- useDebounce hook delays value updates
- Resets pagination when search changes

### Error Handling
- Error Boundary catches React component errors
- Try/catch in useCharacters with exponential backoff
- User-friendly error messages with retry option

### Performance Optimizations
- React.memo on all presentational components
- useMemo for computed values (filters, sorting)
- useCallback for stable function references
- Lazy loading for images
- Efficient Intersection Observer for infinite scroll

### Accessibility
- Semantic HTML (main, header, section)
- ARIA labels on all form inputs
- aria-live for dynamic content updates
- Keyboard navigation support
- Focus management
- Color-blind friendly status indicators

## Troubleshooting

### Port already in use
If port 3000 is already in use, the app will prompt you to use another port.

### API timeout errors
The app automatically retries failed requests with exponential backoff (up to 3 attempts).

### Recently viewed not persisting
Check browser's localStorage is enabled in settings.

## License

MIT - Feel free to use this as a template for your own React projects.
