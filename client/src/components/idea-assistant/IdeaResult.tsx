import { toast } from 'react-toastify';
import { IdeaResponse } from 'shared';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface IdeaResultProps {
  idea: IdeaResponse;
}

const IdeaResult = ({ idea }: IdeaResultProps) => {
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(
      () => toast.success(`${label} copied to clipboard!`),
      () => toast.error('Failed to copy text')
    );
  };
  
  return (
    <Card title="Generated Content Idea">
      <div className="space-y-6">
        {/* Reel Idea Section */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Reel Idea
          </h3>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
            <p className="text-gray-800 dark:text-gray-200">{idea.reelIdea}</p>
            <div className="mt-3 flex justify-end">
              <Button
                variant="text"
                size="sm"
                onClick={() => copyToClipboard(idea.reelIdea, 'Reel idea')}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
                    <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                  </svg>
                }
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
        
        {/* Caption Section */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Caption
          </h3>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
            <p className="text-gray-800 dark:text-gray-200 italic">"{idea.caption}"</p>
            <div className="mt-3 flex justify-end">
              <Button
                variant="text"
                size="sm"
                onClick={() => copyToClipboard(idea.caption, 'Caption')}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
                    <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                  </svg>
                }
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
        
        {/* Hashtags Section */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Hashtags
          </h3>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
            <div className="flex flex-wrap gap-2">
              {idea.hashtags.map((hashtag, index) => (
                <span
                  key={index}
                  className="inline-block bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 px-2 py-1 rounded text-sm"
                >
                  #{hashtag}
                </span>
              ))}
            </div>
            <div className="mt-3 flex justify-end">
              <Button
                variant="text"
                size="sm"
                onClick={() => copyToClipboard(idea.hashtags.map(tag => `#${tag}`).join(' '), 'Hashtags')}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
                    <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                  </svg>
                }
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
        
        {/* Opening Hook Section */}
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
            Opening Hook
          </h3>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
            <p className="text-gray-800 dark:text-gray-200 font-bold">{idea.openingHook}</p>
            <div className="mt-3 flex justify-end">
              <Button
                variant="text"
                size="sm"
                onClick={() => copyToClipboard(idea.openingHook, 'Opening hook')}
                icon={
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
                    <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
                  </svg>
                }
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
        
        {/* Copy All Button */}
        <div className="pt-2">
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              const fullText = `
REEL IDEA:
${idea.reelIdea}

OPENING HOOK:
${idea.openingHook}

CAPTION:
${idea.caption}

HASHTAGS:
${idea.hashtags.map(tag => `#${tag}`).join(' ')}
              `;
              copyToClipboard(fullText, 'All content');
            }}
          >
            Copy All Content
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default IdeaResult;
