# Quick Start Guide

Get the Carbon Emissions Dashboard running in 5 minutes!

---

## ⚡ Prerequisites

✅ MySQL database with existing data in these tables:
- `states`
- `industry_sectors`
- `emissions`

✅ Node.js installed (v16+)

---

## 🚀 Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
copy .env.example .env
```

**Edit `.env` with your database credentials:**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=carbon_emissions
DB_PORT=3306
PORT=5000
```

**Start backend:**
```bash
npm start
```

✅ Backend running on `http://localhost:5000`

---

## 🎨 Step 2: Frontend Setup (2 minutes)

Open a **new terminal**:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend
npm run dev
```

✅ Frontend running on `http://localhost:3000`

---

## 🧪 Step 3: Test (1 minute)

### Test Backend
Open browser: `http://localhost:5000/health`

Should see:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Test API
Open: `http://localhost:5000/api/states`

Should see your states data.

### Test Dashboard
Open: `http://localhost:3000`

Should see the India Dashboard with your data!

---

## ✅ You're Done!

The dashboard is now displaying your real carbon emissions data from MySQL.

---

## 🎯 What You Can Do Now

- **Home** - View India-level emissions summary
- **States** - Browse all states and click for details
- **Industries** - Browse all sectors and click for details
- **Toggle Theme** - Switch between dark/light mode
- **Filter Data** - Use filters on detail pages

---

## 🔧 Troubleshooting

### Backend won't start
```
❌ Database connection failed
```
**Fix**: Check MySQL is running and `.env` credentials are correct

### No data showing
```
Empty charts or tables
```
**Fix**: Verify your database tables have records:
```sql
SELECT COUNT(*) FROM emissions;
```

### Port already in use
```
Error: EADDRINUSE
```
**Fix**: Change port in `.env` file or stop other services

---

## 📚 Next Steps

- Read `SETUP_INSTRUCTIONS.md` for detailed setup
- Check `backend/README.md` for API documentation
- See `frontend/README.md` for frontend details
- Review `README.md` for full project overview

---

## 🆘 Need Help?

1. Check console logs for errors
2. Verify database connection
3. Ensure all tables exist with data
4. Check ports 3000 and 5000 are available

---

**Enjoy your dashboard! 🎉**
