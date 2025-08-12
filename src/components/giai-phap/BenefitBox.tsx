import { ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BenefitItem {
  icon: ReactNode;
  title: string;
  description: string;
}

interface BenefitBoxProps {
  title: string;
  benefits: BenefitItem[];
  className?: string;
}

const BenefitBox = ({ title, benefits, className = "" }: BenefitBoxProps) => {
  return (
    <Card className={`bg-gradient-to-br from-blue-50 to-white border-blue-200 ${className}`}>
      <CardHeader>
        <CardTitle className="text-center text-primary font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
              {benefit.icon}
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">{benefit.title}</h4>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default BenefitBox;