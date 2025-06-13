

interface SkeletonProps {
  type?: 'text' | 'circle' | 'rectangle' | 'card';
  lines?: number;
  height?: number | string;
  width?: number | string;
  className?: string;
}

const Skeleton = ({
  type = 'text',
  lines = 1,
  height,
  width,
  className = '',
}: SkeletonProps) => {
  const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-700 rounded';

  const getSkeletonByType = () => {
    switch (type) {
      case 'circle':
        return (
          <div 
            className={`${baseClasses} rounded-full ${className}`} 
            style={{ 
              height: height || '2.5rem', 
              width: width || '2.5rem'
            }}
          />
        );
        
      case 'rectangle':
        return (
          <div 
            className={`${baseClasses} ${className}`} 
            style={{ 
              height: height || '6rem', 
              width: width || '100%'
            }}
          />
        );
        
      case 'card':
        return (
          <div className={`${baseClasses} p-4 ${className}`} style={{ 
            height: height || 'auto', 
            width: width || '100%'
          }}>
            <div className={`${baseClasses} h-5 w-1/3 mb-4`} />
            <div className={`${baseClasses} h-3 w-full mb-2`} />
            <div className={`${baseClasses} h-3 w-full mb-2`} />
            <div className={`${baseClasses} h-3 w-3/4`} />
          </div>
        );
        
      case 'text':
      default:
        return (
          <div className="flex flex-col space-y-2">
            {Array.from({ length: lines }).map((_, i) => (
              <div
                key={i}
                className={`${baseClasses} h-3 ${className}`}
                style={{ 
                  width: i === lines - 1 && lines > 1 ? '80%' : '100%',
                  height: height || 'auto'
                }}
              />
            ))}
          </div>
        );
    }
  };

  return getSkeletonByType();
};

export default Skeleton;
