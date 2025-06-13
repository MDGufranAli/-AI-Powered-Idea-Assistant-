import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { IdeaRequest, IdeaResponse } from 'shared';
import { ideaAPI } from '../lib/api';
import IdeaForm from '../components/idea-assistant/IdeaForm';
import IdeaResult from '../components/idea-assistant/IdeaResult';
import Skeleton from '../components/ui/Skeleton';

const IdeaAssistantPage = () => {
  const [ideaResult, setIdeaResult] = useState<IdeaResponse | null>(null);
  
  const { mutate: generateIdea, isPending } = useMutation({
    mutationFn: (data: IdeaRequest) => ideaAPI.generateIdea(data),
    onSuccess: (data) => {
      setIdeaResult(data);
      toast.success('Successfully generated content idea!');
    },
    onError: (error: Error) => {
      toast.error(`Failed to generate idea: ${error.message}`);
    },
  });
  
  const handleSubmit = (data: IdeaRequest) => {
    generateIdea(data);
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Content Idea Assistant
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Generate viral Instagram reel ideas with AI-powered suggestions
        </p>
      </div>
      
      <IdeaForm onSubmit={handleSubmit} isLoading={isPending} />
      
      {isPending ? (
        <div className="mt-8">
          <Skeleton type="card" height={300} />
        </div>
      ) : ideaResult ? (
        <div className="mt-8">
          <IdeaResult idea={ideaResult} />
        </div>
      ) : null}
    </div>
  );
};

export default IdeaAssistantPage;
