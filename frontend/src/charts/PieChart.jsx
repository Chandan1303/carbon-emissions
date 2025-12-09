import { PieChart as RechartsPie, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

const PieChart = ({ data, dataKey, nameKey, title }) => {
  const { isDark } = useTheme();

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
        {title && (
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{title}</h3>
        )}
        <div className="flex items-center justify-center h-[300px] text-gray-500 dark:text-gray-400">
          No data available
        </div>
      </div>
    );
  }

  const textColor = isDark ? '#e5e7eb' : '#374151';
  const tooltipBg = isDark ? '#1f2937' : '#ffffff';
  const tooltipBorder = isDark ? '#374151' : '#e5e7eb';
  const tooltipText = isDark ? '#ffffff' : '#000000';

  const renderLabel = ({ name, percent }) => {
    return `${(percent * 100).toFixed(0)}%`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
      {title && (
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={350}>
        <RechartsPie>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            labelLine={true}
            label={renderLabel}
            outerRadius={100}
            fill="#8884d8"
            dataKey={dataKey}
            nameKey={nameKey}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{
              backgroundColor: tooltipBg,
              border: `1px solid ${tooltipBorder}`,
              borderRadius: '8px',
              color: tooltipText,
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
            }}
            labelStyle={{ color: tooltipText, fontWeight: 'bold' }}
            itemStyle={{ color: tooltipText }}
            formatter={(value) => `${parseFloat(value).toFixed(2)} MT`}
          />
          <Legend 
            verticalAlign="bottom"
            height={36}
            wrapperStyle={{ 
              paddingTop: '20px',
              fontSize: '12px'
            }}
            iconType="circle"
          />
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChart;
