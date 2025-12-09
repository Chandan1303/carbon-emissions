import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getSectorTrends, getEmissions } from '../services/api';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import BarChart from '../charts/BarChart';
import LineChart from '../charts/LineChart';
import { ArrowLeft } from 'lucide-react';

const IndustryDetail = () => {
  const { sector_id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [emissions, setEmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedYear, setSelectedYear] = useState('');

  const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024];

  useEffect(() => {
    fetchData();
  }, [sector_id]);

  useEffect(() => {
    fetchEmissions();
  }, [sector_id, selectedYear]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getSectorTrends(sector_id);
      setData(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load sector data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmissions = async () => {
    try {
      const response = await getEmissions({ 
        sector_id, 
        ...(selectedYear && { year: selectedYear })
      });
      setEmissions(response.data);
      
      // Update charts based on filtered data
      if (response.data.length > 0) {
        // Recalculate state breakdown for filtered data
        const stateMap = {};
        response.data.forEach(emission => {
          const stateName = emission.state_name;
          const stateId = emission.state_id;
          const value = parseFloat(emission.emission_value || 0);
          
          if (!stateMap[stateName]) {
            stateMap[stateName] = { state_id: stateId, total: 0 };
          }
          stateMap[stateName].total += value;
        });
        
        const stateBreakdown = Object.entries(stateMap).map(([state_name, data]) => ({
          state_name,
          state_id: data.state_id,
          total_emission: data.total
        })).sort((a, b) => b.total_emission - a.total_emission);
        
        // Recalculate yearly trend for filtered data
        const yearMap = {};
        response.data.forEach(emission => {
          const year = emission.year;
          const value = parseFloat(emission.emission_value || 0);
          
          if (!yearMap[year]) {
            yearMap[year] = 0;
          }
          yearMap[year] += value;
        });
        
        const yearlyTrend = Object.entries(yearMap).map(([year, total_emission]) => ({
          year: parseInt(year),
          total_emission
        })).sort((a, b) => a.year - b.year);
        
        // Update data with filtered charts
        setData(prevData => ({
          ...prevData,
          stateBreakdown,
          yearlyTrend
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/industries')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
        >
          <ArrowLeft className="text-gray-600 dark:text-gray-400" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            {data.sector?.sector_name}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Industry sector emissions analysis
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Filter by Year:
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Years</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setSelectedYear('')}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Clear Filter
          </button>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart
          data={data.stateBreakdown?.slice(0, 10).map(item => ({
            name: item.state_name,
            emissions: parseFloat(item.total_emission)
          }))}
          dataKey="emissions"
          xKey="name"
          title="Top 10 States by Emissions"
          color="#10b981"
        />
        
        <LineChart
          data={data.yearlyTrend?.map(item => ({
            year: item.year,
            emissions: parseFloat(item.total_emission)
          }))}
          dataKey="emissions"
          xKey="year"
          title={`Year-wise Emission Trends - ${data.sector?.sector_name}`}
          color="#f59e0b"
        />
      </div>

      {/* Top States List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
          Top States by Emissions
        </h3>
        <div className="space-y-3">
          {data.stateBreakdown?.slice(0, 5).map((state, index) => (
            <div
              key={state.state_id}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
              onClick={() => navigate(`/state/${state.state_id}`)}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                <span className="text-gray-800 dark:text-white font-medium">{state.state_name}</span>
              </div>
              <span className="text-gray-600 dark:text-gray-300">
                {parseFloat(state.total_emission).toFixed(2)} MT
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Emissions Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
            Emission Records
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">State</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Emission (MT)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {emissions.map((emission) => (
                <tr key={emission.emission_id}>
                  <td className="px-6 py-4 text-sm text-gray-800 dark:text-gray-200">{emission.year}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 dark:text-gray-200">{emission.state_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-800 dark:text-gray-200">
                    {parseFloat(emission.emission_value).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default IndustryDetail;
