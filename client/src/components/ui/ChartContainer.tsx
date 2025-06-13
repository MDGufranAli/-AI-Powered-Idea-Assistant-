import { ReactNode } from 'react';

interface ChartContainerProps {
  title: string;
  description?: string;
  height?: number;
  className?: string;
  children: ReactNode;
  legend?: ReactNode;
}

const ChartContainer = ({
  title,
  description,
  height = 300,
  className = '',
  children,
  legend,
}: ChartContainerProps) => {
  return (
    <div className={`card ${className}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="section-title mb-1">{title}</h3>
          {description && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
          )}
        </div>
        {legend && <div className="flex space-x-4">{legend}</div>}
      </div>
      
      <div style={{ height }} className="w-full">
        {children}
      </div>
    </div>
  );
};

export default ChartContainer;
