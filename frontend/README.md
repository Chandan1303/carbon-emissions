# Frontend - Carbon Emissions Dashboard

## Overview

React-based dashboard that displays carbon emissions data from your MySQL database via the Express API.

**Data Source**: All data is fetched from your existing database using API calls. No mock or sample data is used.

---

## Features

✅ **India Dashboard** - Overview with charts and summary cards
✅ **States Page** - List all states with emission totals
✅ **State Detail** - Detailed analysis for each state
✅ **Industries Page** - List all sectors with emission totals
✅ **Industry Detail** - Detailed analysis for each sector
✅ **Dark/Light Mode** - Theme toggle with localStorage
✅ **Responsive Design** - Works on all devices
✅ **Interactive Charts** - Bar, Pie, and Line charts using Recharts

---

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Recharts** - Chart library
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Icon library

---

## Installation

```bash
npm install
```

---

## Configuration

Create `.env` file (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

Default API URL is `http://localhost:5000/api` if not specified.

---

## Development

Start development server:
```bash
npm run dev
```

Runs on: `http://localhost:3000`

---

## Build for Production

```bash
npm run build
```

Output directory: `dist/`

Preview production build:
```bash
npm run preview
```

---

## Project Structure

```
src/
├── pages/
│   ├── Home.jsx              # India dashboard
│   ├── States.jsx            # States list
│   ├── StateDetail.jsx       # State detail page
│   ├── Industries.jsx        # Industries list
│   └── IndustryDetail.jsx    # Industry detail page
│
├── components/
│   ├── Sidebar.jsx           # Navigation sidebar
│   ├── Card.jsx              # Summary card
│   ├── Loading.jsx           # Loading spinner
│   └── ErrorMessage.jsx      # Error display
│
├── charts/
│   ├── BarChart.jsx          # Bar chart component
│   ├── PieChart.jsx          # Pie chart component
│   └── LineChart.jsx         # Line chart component
│
├── context/
│   └── ThemeContext.jsx      # Dark/Light mode context
│
├── services/
│   └── api.js                # Axios API service
│
├── App.jsx                   # Main app with routing
├── main.jsx                  # React entry point
└── index.css                 # Global styles
```

---

## API Integration

All data is fetched from the backend API:

```javascript
// Get all states
const states = await getStates();

// Get India summary
const summary = await getIndiaSummary();

// Get state trends
const trends = await getStateTrends(stateId);

// Get filtered emissions
const emissions = await getEmissions({ 
  state_id: 1, 
  year: 2022 
});
```

See `src/services/api.js` for all available methods.

---

## Pages

### 1. Home Dashboard (`/`)
- Total emissions summary cards
- Bar chart: Top 10 states by emissions
- Pie chart: Emissions by sector
- Line chart: Year-wise trends

### 2. States List (`/states`)
- Grid of all states
- Total emissions per state
- Click to view state details

### 3. State Detail (`/state/:state_id`)
- State name and info
- Pie chart: Emissions by sector
- Line chart: Year-wise trends
- Emissions table with filters

### 4. Industries List (`/industries`)
- Grid of all industry sectors
- Total emissions per sector
- Click to view sector details

### 5. Industry Detail (`/industry/:sector_id`)
- Sector name and info
- Bar chart: Top 10 states
- Line chart: Year-wise trends
- Top states ranking
- Emissions table with filters

---

## Components

### Card
Summary card with icon, title, value, and subtitle.

```jsx
<Card
  title="Total Emissions"
  value="5234.7 MT"
  subtitle="All time"
  icon={Leaf}
  color="green"
/>
```

### Charts
Reusable chart components with consistent styling.

```jsx
<BarChart
  data={data}
  dataKey="emissions"
  xKey="name"
  title="Emissions by State"
  color="#3b82f6"
/>

<PieChart
  data={data}
  dataKey="value"
  nameKey="name"
  title="Emissions by Sector"
/>

<LineChart
  data={data}
  dataKey="emissions"
  xKey="year"
  title="Year-wise Trends"
  color="#10b981"
/>
```

### Loading & Error
Loading spinner and error message components.

```jsx
{loading && <Loading />}
{error && <ErrorMessage message={error} />}
```

---

## Dark Mode

Theme is managed by `ThemeContext`:

```jsx
const { isDark, toggleTheme } = useTheme();
```

Theme preference is saved in localStorage and persists across sessions.

---

## Styling

Tailwind CSS utility classes are used throughout:

```jsx
<div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
  <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
    Title
  </h1>
</div>
```

Custom scrollbar styles are defined in `index.css`.

---

## Responsive Design

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Example:
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Cards */}
</div>
```

---

## Error Handling

All API calls include error handling:

```jsx
try {
  const response = await getIndiaSummary();
  setData(response.data);
  setError(null);
} catch (err) {
  setError('Failed to load data');
  console.error(err);
} finally {
  setLoading(false);
}
```

---

## Data Flow

1. Component mounts
2. `useEffect` triggers API call
3. Loading state shown
4. Data fetched from backend
5. State updated with data
6. Charts and tables rendered
7. Error shown if request fails

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

---

## Performance

- Code splitting with React Router
- Lazy loading of routes
- Optimized chart rendering
- Efficient re-renders with React hooks

---

## Deployment

### Vercel
```bash
npm run build
vercel --prod
```

### Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Environment Variables
Set `VITE_API_URL` to your production API URL.

---

## Troubleshooting

### Charts not showing
- Check if API is returning data
- Verify data format matches chart props
- Check browser console for errors

### API errors
- Ensure backend is running
- Check API URL in `.env`
- Verify CORS is enabled on backend

### Dark mode not working
- Check localStorage permissions
- Clear browser cache
- Verify ThemeProvider wraps App

---

## Development Tips

- Use React DevTools for debugging
- Check Network tab for API calls
- Use `console.log` to inspect data
- Test responsive design with browser tools

---

**Ready to run?** Execute `npm run dev` and open `http://localhost:3000`
