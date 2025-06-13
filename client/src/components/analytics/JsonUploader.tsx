import { useState, useCallback } from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { InsightsResponse } from 'shared';
import { insightAPI } from '../../lib/api';
import Button from '../ui/Button';

interface JsonUploaderProps {
  onUpload: (data: InsightsResponse) => void;
}

const JsonUploader = ({ onUpload }: JsonUploaderProps) => {
  const [isDragging, setIsDragging] = useState(false);
  
  const { mutate: uploadInsights, isPending } = useMutation({
    mutationFn: insightAPI.uploadInsights,
    onSuccess: (data) => {
      onUpload(data);
      toast.success('Data uploaded successfully!');
    },
    onError: () => {
      toast.error('Failed to upload data. Please check your JSON format.');
    },
  });
  
  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);
  
  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  const processFile = useCallback((file: File) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const result = e.target?.result as string;
        const data = JSON.parse(result) as InsightsResponse;
        
        // Basic validation
        if (!data.followerData || !data.engagementData || !data.bestPostingTimes) {
          throw new Error('Invalid data format');
        }
        
        // Upload to API (or just update locally)
        uploadInsights(data);
      } catch (error) {
        toast.error('Invalid JSON format. Please check your file.');
      }
    };
    
    reader.readAsText(file);
  }, [uploadInsights]);
  
  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type !== 'application/json') {
        toast.error('Please upload a JSON file');
        return;
      }
      
      processFile(file);
    }
  }, [processFile]);
  
  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  }, [processFile]);
  
  return (
    <div>
      <label htmlFor="json-upload">
        <div
          className={`flex cursor-pointer ${
            isDragging ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-300 dark:border-primary-700' : ''
          }`}
        >
          <Button
            variant="primary"
            loading={isPending}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            }
          >
            Upload JSON
          </Button>
        </div>
      </label>
      <input
        type="file"
        id="json-upload"
        accept=".json"
        onChange={handleFileInput}
        className="hidden"
      />
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`fixed inset-0 pointer-events-none opacity-0 ${
          isDragging ? 'opacity-100 bg-primary-500/20 z-50' : ''
        }`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg border-2 border-dashed border-primary-500">
            <p className="text-xl font-medium">Drop your JSON file here</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JsonUploader;
