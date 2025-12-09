import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, MapPin, Factory, Leaf } from 'lucide-react';
import { getIndiaSummary, getEmissions } from '../services/api';
import Card from '../components/Card';
import BarChart from '../charts/BarChart';
import PieChart from '../charts/PieChart';
import LineChart from '../charts/LineChart';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';

const Home = () => {
  const [data, setData] = useState(null);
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
      const response = await getIndiaSummary();
      
      // If year filter is selected, filter the data
      if (selectedYear) {
        const filteredEmissions = await getEmissions({ year: selectedYear });
        
        // Recalculate summaries for filtered year
        const stateMap = {};
        const sectorMap = {};
        let yearTotal = 0;
        
        filteredEmissions.data.forEach(emission => {
          const value = parseFloat(emission.emission_value || 0);
          yearTotal += value;
          
          if (!stateMap[emission.state_name]) {
            stateMap[emission.state_name] = 0;
          }
          stateMap[emission.state_name] += value;
          
          if (!sectorMap[emission.sector_name]) {
            sectorMap[emission.sector_name] = 0;
          }
          sectorMap[emission.sector_name] += value;
        });
        
        const byState = Object.entries(stateMap).map(([state_name, total_emission]) => ({
          state_name,
          total_emission
        })).sort((a, b) => b.total_emission - a.total_emission);
        
        const bySector = Object.entries(sectorMap).map(([sector_name, total_emission]) => ({
          sector_name,
          total_emission
        })).sort((a, b) => b.total_emission - a.total_emission);
        
        setData({
          ...response.data,
          total: yearTotal,
          byState,
          bySector,
          yearly: response.data.yearly.filter(y => y.year == selectedYear)
        });
      } else {
        setData(response.data);
      }
      
      setError(null);
    } catch (err) {
      setError('Failed to load data. Please check your connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!data) return null;

  const totalEmission = data.total ? parseFloat(data.total).toFixed(2) : '0.00';
  const avgYearlyEmission = data.yearly?.length && data.total
    ? (parseFloat(data.total) / data.yearly.length).toFixed(2) 
    : '0.00';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            India Carbon Emissions Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Comprehensive analysis of carbon emissions across India
          </p>
        </div>
        
        {/* Year Filter */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Filter by Year:
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">All Years</option>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Total Emissions"
          value={`${totalEmission} MT`}
          subtitle="All time"
          icon={Leaf}
          color="green"
        />
        <Card
          title="Avg Yearly Emissions"
          value={`${avgYearlyEmission} MT`}
          subtitle="Per year"
          icon={TrendingUp}
          color="blue"
        />
        <Card
          title="States"
          value={data.byState?.length || 0}
          subtitle="Total states"
          icon={MapPin}
          color="purple"
        />
        <Card
          title="Sectors"
          value={data.bySector?.length || 0}
          subtitle="Industry sectors"
          icon={Factory}
          color="orange"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarChart
          data={data.byState?.slice(0, 10).map(item => ({
            name: item.state_name,
            emissions: parseFloat(item.total_emission || 0)
          })) || []}
          dataKey="emissions"
          xKey="name"
          title="Top 10 States by Total Emissions"
          color="#3b82f6"
        />
        
        <PieChart
          data={data.bySector?.map(item => ({
            name: item.sector_name,
            value: parseFloat(item.total_emission || 0)
          })) || []}
          dataKey="value"
          nameKey="name"
          title="Emissions Distribution by Industry Sector"
        />
      </div>

      <LineChart
        data={data.yearly?.map(item => ({
          year: item.year,
          emissions: parseFloat(item.total_emission || 0)
        })) || []}
        dataKey="emissions"
        xKey="year"
        title="Year-wise Emission Trends (India)"
        color="#10b981"
      />
    </div>
  );
};

export default Home;
