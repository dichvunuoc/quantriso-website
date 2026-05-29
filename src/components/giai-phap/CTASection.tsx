import { Button } from '@/components/ui/button';

interface CTASectionProps {
  title: string;
  ctaText: string;
  background?: 'gradient' | 'blue' | 'white';
}

const CTASection = ({ title, ctaText, background = 'gradient' }: CTASectionProps) => {
  const backgroundClasses = {
    gradient: 'bg-gradient-to-r from-blue-600 to-blue-700',
    blue: 'bg-[#5baaff]',
    white: 'bg-white dark:bg-slate-950 border-t border-border dark:border-slate-800'
  };

  const textColor = background === 'white' ? 'text-foreground' : 'text-white';
  const buttonClasses = background === 'white' 
    ? 'bg-gradient-to-r from-[#5baaff] to-[#3386e6] text-white hover:from-[#3386e6] hover:to-[#5baaff]'
    : 'bg-white text-blue-700 hover:bg-blue-50';

  return (
    <section className={`py-20 ${backgroundClasses[background]}`}>
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-8 ${textColor} max-w-4xl mx-auto leading-tight`}>
          {title}
        </h2>
        <Button
          size="lg"
          className={`${buttonClasses} font-semibold px-8 py-4 text-lg rounded-xl transition-all duration-300 transform hover:scale-105 shadow-xl`}
        >
          {ctaText}
        </Button>
      </div>
    </section>
  );
};

export default CTASection;