# Carbon Emissions Dashboard - India

A full-stack web application for analyzing carbon emissions across India with interactive visualizations and detailed analytics.

## 🚀 Features

- **India-level Dashboard**: Overview of emissions with bar charts, pie charts, and line graphs
- **State-wise Analysis**: Detailed emissions data for each state with sector breakdowns
- **Industry Sector Analysis**: View emissions by industry with state-wise comparisons
- **Interactive Filters**: Filter data by year, state, and sector
- **Dark/Light Mode**: Toggle between themes for comfortable viewing
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices

## 📊 Tech Stack

### Backend
- Node.js + Express
- MySQL (with mysql2)
- RESTful API architecture
- CORS enabled

### Frontend
- React 18 + Vite
- React Router for navigation
- Recharts for data visualization
- Tailwind CSS for styling
- Axios for API calls
- Lucide React for icons

## 📁 Project Structure

```
carbon-emissions-dashboard/
├── backend/
│   ├── index.js                 # Express server entry point
│   ├── database/
│   │   └── db.js               # MySQL connection pool
│   ├── routes/
│   │   └── emissionRoutes.js   # API routes
│   ├── controllers/
│   │   └── emissionController.js # Request handlers
│   ├── services/
│   │   └── emissionService.js  # Database queries
│   ├── .env.example            # Environment variables template
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── Home.jsx        # India dashboard
    │   │   ├── States.jsx      # States list
    │   │   ├── StateDetail.jsx # State details
    │   │   ├── Industries.jsx  # Industries list
    │   │   └── IndustryDetail.jsx # Industry details
    │   ├── components/
    │   │   ├── Sidebar.jsx     # Navigation sidebar
    │   │   ├── Card.jsx        # Summary card component
    │   │   ├── Loading.jsx     # Loading spinner
    │   │   └── ErrorMessage.jsx # Error display
    │   ├── charts/
    │   │   ├── BarChart.jsx    # Bar chart component
    │   │   ├── PieChart.jsx    # Pie chart component
    │   │   └── LineChart.jsx   # Line chart component
    │   ├── context/
    │   │   └── ThemeContext.jsx # Dark/Light mode
    │   ├── services/
    │   │   └── api.js          # Axios API service
    │   ├── App.jsx             # Main app component
    │   ├── main.jsx            # React entry point
    │   └── index.css           # Global styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

## 🗄️ Database Schema

This application connects to your **existing MySQL database** and fetches data using SELECT queries only.

### Expected Tables:

**states**
- `state_id` (INT, PK)
- `state_name` (VARCHAR)

**industry_sectors**
- `sector_id` (INT, PK)
- `sector_name` (VARCHAR)

**emissions**
- `emission_id` (INT, PK)
- `state_id` (INT, FK → states.state_id)
- `sector_id` (INT, FK → industry_sectors.sector_id)
- `year` (INT)
- `emission_value` (FLOAT)

⚠️ **Important**: This application will **NOT** create, insert, or modify any data. It only reads from your existing tables.

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/states` | Get all states |
| GET | `/api/sectors` | Get all industry sectors |
| GET | `/api/emissions` | Get all emissions (with optional filters) |
| GET | `/api/emissions?state_id=1` | Filter by state |
| GET | `/api/emissions?sector_id=2` | Filter by sector |
| GET | `/api/emissions?year=2022` | Filter by year |
| GET | `/api/emissions/india` | India-level summary |
| GET | `/api/emissions/trends/state/:state_id` | State trends |
| GET | `/api/emissions/trends/sector/:sector_id` | Sector trends |

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from example:
```bash
copy .env.example .env
```

4. Configure your database in `.env`:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=carbon_emissions
DB_PORT=3306
PORT=5000
NODE_ENV=development
```

5. Ensure your MySQL database has the required tables with data:
   - `states` table with state records
   - `industry_sectors` table with sector records
   - `emissions` table with emission records

   The application will connect to your existing database and fetch data using SELECT queries only.

6. Start the backend server:
```bash
npm start
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```bash
copy .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## 🎨 Features Overview

### Home Dashboard
- Total emissions summary cards
- Bar chart showing top 10 states by emissions
- Pie chart showing emissions by sector
- Line chart showing year-wise trends

### State Dashboard
- State-specific emission analysis
- Pie chart of emissions by industry sector
- Line chart of year-wise trends
- Detailed emissions table with filters

### Industry Dashboard
- Industry sector emission analysis
- Bar chart of top states
- Line chart of year-wise trends
- Top states ranking list
- Detailed emissions table

## 🌙 Dark Mode

Toggle between light and dark themes using the button in the sidebar. Theme preference is saved in localStorage.

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

### Build for Production
```bash
cd frontend
npm run build
```

## 📝 Data Source

This application fetches data from your **existing MySQL database**. 

**No sample data is generated or inserted.** The dashboard will display whatever data currently exists in your:
- `states` table
- `industry_sectors` table  
- `emissions` table

All API endpoints use SELECT queries to fetch real data from your database.

## 🚀 Deployment

### Backend Deployment
- Deploy to services like Heroku, Railway, or AWS
- Ensure environment variables are set
- Use production MySQL database

### Frontend Deployment
- Build the project: `npm run build`
- Deploy to Vercel, Netlify, or any static hosting
- Update API URL in environment variables

## 📄 License

MIT License

## 👨‍💻 Author

Built with ❤️ for analyzing carbon emissions across India
