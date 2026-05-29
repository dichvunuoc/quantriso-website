import { ReactNode } from 'react';
import { Card, CardContent } from '@/components/ui/card';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  hover?: boolean;
  className?: string;
}

const FeatureCard = ({ icon, title, description, hover = true, className = "" }: FeatureCardProps) => {
  const hasBg = className.includes('bg-');
  const bgClass = hasBg ? '' : 'bg-white/70 dark:bg-slate-900/60 border border-slate-100/50 dark:border-slate-800/40';
  return (
    <Card className={`${hover ? 'card-elegant' : ''} border-0 backdrop-blur-sm ${bgClass} ${className}`}>
      <CardContent className="p-6 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-[#5baaff] to-[#3386e6] flex items-center justify-center text-white">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3 text-foreground">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;