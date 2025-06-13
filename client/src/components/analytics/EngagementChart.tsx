import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { InsightData } from 'shared';
import { formatDate } from '../../utils/dateUtils';
import ChartContainer from '../ui/ChartContainer';

interface EngagementChartProps {
  data: InsightData[];
}

const EngagementChart = ({ data }: EngagementChartProps) => {
  const formatChartData = (chartData: InsightData[]) => {
    return chartData.map((item) => ({
      ...item,
      date: formatDate(item.date),
      engagementRate: ((item.engagement / item.followers) * 100).toFixed(1),
    }));
  };
  
  // Calculate average engagement rate
  const totalEngagement = data.reduce((sum, item) => sum + item.engagement, 0);
  const totalFollowers = data.reduce((sum, item) => sum + item.followers, 0);
  const avgEngagementRate = totalFollowers > 0
    ? ((totalEngagement / totalFollowers) * 100).toFixed(2)
    : '0';
  
  const formattedData = formatChartData(data);
  
  return (
    <ChartContainer
      title="Engagement by Day"
      description={`Average engagement rate: ${avgEngagementRate}%`}
      height={350}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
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
            formatter={(value, name) => {
              if (name === 'engagement') return [`${value} interactions`, 'Engagement'];
              return [`${value}%`, 'Engagement Rate'];
            }}
            labelFormatter={(label) => `Date: ${label}`}
          />
          <Bar 
            dataKey="engagement" 
            name="Engagement"
            fill="#4F46E5"
            radius={[4, 4, 0, 0]}
            barSize={25}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default EngagementChart;
