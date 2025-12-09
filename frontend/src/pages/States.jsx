import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStates, getIndiaSummary, getEmissions } from '../services/api';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import { ChevronRight } from 'lucide-react';

const States = () => {
  const [states, setStates] = useState([]);
  const [emissions, setEmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedYear, setSelectedYear] = useState('');
  const navigate = useNavigate();

  const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024];

  useEffect(() => {
    fetchData();
  }, [selectedYear]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const statesRes = await getStates();
      setStates(statesRes.data);
      
      if (selectedYear) {
        // Fetch filtered emissions for selected year
        const filteredEmissions = await getEmissions({ year: selectedYear });
        
        // Calculate state totals for the selected year
        const stateMap = {};
        filteredEmissions.data.forEach(emission => {
          const stateName = emission.state_name;
          const value = parseFloat(emission.emission_value || 0);
          
          if (!stateMap[stateName]) {
            stateMap[stateName] = 0;
          }
          stateMap[stateName] += value;
        });
        
        const byState = Object.entries(stateMap).map(([state_name, total_emission]) => ({
          state_name,
          total_emission
        }));
        
        setEmissions(byState);
      } else {
        // Fetch all emissions
        const summaryRes = await getIndiaSummary();
        setEmissions(summaryRes.data.byState);
      }
      
      setError(null);
    } catch (err) {
      setError('Failed to load states data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  const statesWithEmissions = states.map(state => {
    const emission = emissions.find(e => e.state_name === state.state_name);
    return {
      ...state,
      total_emission: emission?.total_emission || 0
    };
  }).sort((a, b) => b.total_emission - a.total_emission);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-white">States</h1>
            <p className="text-green-100 mt-2 text-lg">
              View emissions data by state across India
            </p>
          </div>
          
          {/* Year Filter */}
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
            <label className="text-sm font-medium text-white">
              Filter by Year:
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-white/20 rounded-lg bg-white/20 backdrop-blur-sm text-white focus:ring-2 focus:ring-white/50 focus:border-transparent"
            >
              <option value="" className="text-gray-800">All Years</option>
              {years.map(year => (
                <option key={year} value={year} className="text-gray-800">{year}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statesWithEmissions.map((state, index) => (
          <div
            key={state.state_id}
            onClick={() => navigate(`/state/${state.state_id}`)}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 cursor-pointer hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                    {state.state_name}
                  </h3>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((state.total_emission / statesWithEmissions[0].total_emission) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>
                <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 mt-2">
                  {parseFloat(state.total_emission).toFixed(2)} MT
                </p>
              </div>
              <ChevronRight className="text-gray-400 group-hover:text-green-500 group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default States;
