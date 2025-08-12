import { ReactNode } from 'react';

interface TimelineStepProps {
  icon: ReactNode;
  title: string;
  description: string;
  number: number;
  isLast?: boolean;
}

const TimelineStep = ({ icon, title, description, number, isLast = false }: TimelineStepProps) => {
  return (
    <div className="flex items-start space-x-4">
      {/* Step Number & Icon */}
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white font-bold text-lg shadow-lg">
          <span className="absolute text-xs">{number}</span>
          <div className="mt-1">{icon}</div>
        </div>
        {!isLast && <div className="w-0.5 h-16 bg-gradient-to-b from-primary to-transparent mt-4"></div>}
      </div>
      
      {/* Content */}
      <div className="flex-1 pb-8">
        <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default TimelineStep;