import { LineChart as RechartsLine, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useTheme } from '../context/ThemeContext';

const LineChart = ({ data, dataKey, xKey, title, color = '#3b82f6' }) => {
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
  const gridColor = isDark ? '#4b5563' : '#e5e7eb';
  const tooltipBg = isDark ? '#1f2937' : '#ffffff';
  const tooltipBorder = isDark ? '#374151' : '#e5e7eb';
  const tooltipText = isDark ? '#ffffff' : '#000000';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700">
      {title && (
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={350}>
        <RechartsLine data={data} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.3} />
          <XAxis 
            dataKey={xKey} 
            stroke={textColor}
            tick={{ fill: textColor, fontSize: 12 }}
            label={{ 
              value: 'Year', 
              position: 'insideBottom', 
              offset: -10,
              style: { fill: textColor, fontSize: 12 }
            }}
          />
          <YAxis 
            stroke={textColor}
            tick={{ fill: textColor, fontSize: 12 }}
            label={{ 
              value: 'Emissions (MT)', 
              angle: -90, 
              position: 'insideLeft',
              style: { fill: textColor, fontSize: 12 }
            }}
          />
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
            formatter={(value) => [`${parseFloat(value).toFixed(2)} MT`, 'Emissions']}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '10px' }}
            iconType="line"
          />
          <Line 
            type="monotone" 
            dataKey={dataKey} 
            stroke={color} 
            strokeWidth={3}
            dot={{ fill: color, r: 5, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 7, strokeWidth: 2 }}
            name="Emissions (MT)"
          />
        </RechartsLine>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChart;
