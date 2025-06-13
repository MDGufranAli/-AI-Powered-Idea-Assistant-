import { BestPostingTime } from 'shared';
import { formatPercentage } from '../../utils/dateUtils';
import Card from '../ui/Card';

interface BestTimeCardProps {
  data: BestPostingTime[];
}

const BestTimeCard = ({ data }: BestTimeCardProps) => {
  // Sort data by engagement rate in descending order
  const sortedTimes = [...data].sort((a, b) => b.engagementRate - a.engagementRate);
  
  return (
    <Card title="Best Time to Post">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Top performing times based on engagement rates
          </div>
        </div>
        
        <div className="space-y-4">
          {sortedTimes.map((item, index) => (
            <div
              key={`${item.day}-${item.time}`}
              className={`flex items-center justify-between p-3 rounded-lg ${
                index === 0
                  ? 'bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800'
                  : 'bg-gray-50 dark:bg-gray-800'
              }`}
            >
              <div className="flex items-center space-x-3">
                {index === 0 && (
                  <div className="text-primary-600 dark:text-primary-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">
                    {item.day}, {item.time}
                  </div>
                  {index === 0 && (
                    <div className="text-xs text-primary-600 dark:text-primary-400">
                      Best performing time overall
                    </div>
                  )}
                </div>
              </div>
              <div className="text-sm font-medium">
                {formatPercentage(item.engagementRate)}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-xs text-gray-500 dark:text-gray-400 pt-2">
          Based on your average engagement rates from the last 30 days
        </div>
      </div>
    </Card>
  );
};

export default BestTimeCard;
