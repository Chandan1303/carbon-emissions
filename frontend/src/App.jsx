import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import States from './pages/States';
import StateDetail from './pages/StateDetail';
import Industries from './pages/Industries';
import IndustryDetail from './pages/IndustryDetail';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/states" element={<States />} />
              <Route path="/state/:state_id" element={<StateDetail />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/industry/:sector_id" element={<IndustryDetail />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
