import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { InsightsResponse } from 'shared';
import { insightAPI } from '../lib/api';
import FollowerChart from '../components/analytics/FollowerChart';
import EngagementChart from '../components/analytics/EngagementChart';
import BestTimeCard from '../components/analytics/BestTimeCard';
import JsonUploader from '../components/analytics/JsonUploader';
import Skeleton from '../components/ui/Skeleton';
import Button from '../components/ui/Button';

const AnalyticsPage = () => {
  const [insights, setInsights] = useState<InsightsResponse | null>(null);
  
  // Fetch insights data
  const { data, isLoading } = useQuery({
    queryKey: ['insights'],
    queryFn: () => insightAPI.getInsights(),
  });

  // Update state when data changes
  useEffect(() => {
    if (data) {
      setInsights(data);
    }
  }, [data]);

  // Handle API errors
  useEffect(() => {
    return () => {
      toast.error('Failed to load analytics data');
    };
  }, []);
  
  // Export insights as CSV
  const { mutate: exportInsights, isPending: isExporting } = useMutation({
    mutationFn: insightAPI.exportInsights,
    onSuccess: (data) => {
      // Create a download link and trigger it
      const url = window.URL.createObjectURL(data);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'instagram-insights.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      toast.success('Report downloaded successfully!');
    },
    onError: () => {
      toast.error('Failed to download report');
    },
  });
  
  // Handle custom data upload
  const handleDataUpload = (data: InsightsResponse) => {
    setInsights(data);
    toast.success('Custom data loaded successfully!');
  };
  
  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Instagram Analytics
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Track your performance and optimize your content strategy
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0">
          <JsonUploader onUpload={handleDataUpload} />
          <Button
            variant="outline"
            onClick={() => exportInsights()}
            loading={isExporting}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            }
          >
            Download CSV
          </Button>
        </div>
      </div>
      
      {isLoading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-3">
            <Skeleton type="rectangle" height={300} />
          </div>
          <div className="lg:col-span-2">
            <Skeleton type="rectangle" height={350} />
          </div>
          <div className="lg:col-span-1">
            <Skeleton type="card" height={350} />
          </div>
        </div>
      ) : insights ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-3">
            <FollowerChart data={insights.followerData} />
          </div>
          <div className="lg:col-span-2">
            <EngagementChart data={insights.engagementData} />
          </div>
          <div className="lg:col-span-1">
            <BestTimeCard data={insights.bestPostingTimes} />
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            No analytics data available. Please upload a JSON file or check back later.
          </p>
        </div>
      )}
    </div>
  );
};

export default AnalyticsPage;
