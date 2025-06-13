import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  className?: string;
  children: ReactNode;
}

const Card = ({ title, className = '', children }: CardProps) => {
  return (
    <div className={`card ${className}`}>
      {title && <h2 className="section-title">{title}</h2>}
      {children}
    </div>
  );
};

export default Card;
