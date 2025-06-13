import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { InsightData } from 'shared';
import { formatDate } from '../../utils/dateUtils';
import ChartContainer from '../ui/ChartContainer';

interface FollowerChartProps {
  data: InsightData[];
}

const FollowerChart = ({ data }: FollowerChartProps) => {
  const formatChartData = (chartData: InsightData[]) => {
    return chartData.map((item) => ({
      ...item,
      date: formatDate(item.date), // Format date for display
    }));
  };
  
  // Calculate previous period and growth
  const firstDayValue = data[0]?.followers || 0;
  const lastDayValue = data[data.length - 1]?.followers || 0;
  const followerGrowth = lastDayValue - firstDayValue;
  const growthPercentage = firstDayValue > 0 
    ? ((lastDayValue - firstDayValue) / firstDayValue * 100).toFixed(1)
    : '0';
  
  const formattedData = formatChartData(data);
  
  return (
    <ChartContainer 
      title="Follower Growth" 
      description={`+${followerGrowth} followers (${growthPercentage}%) in the last 7 days`}
      height={300}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={formattedData}
          margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12 }}
            stroke="#9ca3af"
          />
          <YAxis 
            tick={{ fontSize: 12 }}
            stroke="#9ca3af"
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              borderColor: '#e5e7eb',
              borderRadius: '0.5rem',
              boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
            }}
            formatter={(value) => [`${value} followers`, 'Followers']}
          />
          <Line
            type="monotone"
            dataKey="followers"
            stroke="#4F46E5"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6, strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default FollowerChart;
