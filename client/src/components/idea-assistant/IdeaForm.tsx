import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { IdeaRequest } from 'shared';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface IdeaFormProps {
  onSubmit: (data: IdeaRequest) => void;
  isLoading: boolean;
}

const NICHE_OPTIONS = [
  'Fashion',
  'Fitness',
  'Food',
  'Travel',
  'Beauty',
  'Tech',
  'Business',
  'Education',
  'Lifestyle',
  'Gaming',
  'Health',
  'Parenting',
  'Music',
  'Art',
  'Photography',
  'Sports',
  'DIY & Crafts',
  'Personal Development',
  'Comedy',
  'Finance',
  'Other',
];

const IdeaForm = ({ onSubmit, isLoading }: IdeaFormProps) => {
  const { register, handleSubmit, formState: { errors } } = useForm<IdeaRequest>({
    defaultValues: {
      topic: '',
      niche: 'Lifestyle',
    },
  });
  
  const [customNiche, setCustomNiche] = useState<boolean>(false);
  
  const onFormSubmit = handleSubmit((data) => {
    onSubmit(data);
  });
  
  return (
    <Card>
      <form onSubmit={onFormSubmit}>
        <div className="space-y-6">
          {/* Topic input */}
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              What would you like to create content about?
            </label>
            <div className="mt-1">
              <input
                id="topic"
                type="text"
                className={`form-input ${errors.topic ? 'border-red-500' : ''}`}
                placeholder="e.g., morning routine, productivity tips, summer fashion"
                {...register('topic', { required: 'Topic is required' })}
              />
            </div>
            {errors.topic && (
              <p className="mt-1 text-sm text-red-600">{errors.topic.message}</p>
            )}
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Be specific to get better results
            </p>
          </div>
          
          {/* Niche selection */}
          <div>
            <label htmlFor="niche" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Content niche
            </label>
            <div className="mt-1">
              {customNiche ? (
                <input
                  id="custom-niche"
                  type="text"
                  className={`form-input ${errors.niche ? 'border-red-500' : ''}`}
                  placeholder="Enter your niche"
                  {...register('niche', { required: 'Niche is required' })}
                />
              ) : (
                <select
                  id="niche"
                  className={`form-input ${errors.niche ? 'border-red-500' : ''}`}
                  {...register('niche', { required: 'Niche is required' })}
                >
                  {NICHE_OPTIONS.map((niche) => (
                    <option key={niche} value={niche}>
                      {niche}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <div className="mt-2">
              <button
                type="button"
                className="text-sm text-primary-600 hover:text-primary-500 dark:text-primary-400"
                onClick={() => setCustomNiche(!customNiche)}
              >
                {customNiche ? 'Select from list' : 'Use custom niche'}
              </button>
            </div>
          </div>
          
          {/* Submit button */}
          <div>
            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={isLoading}
            >
              Generate Content Idea
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
};

export default IdeaForm;
