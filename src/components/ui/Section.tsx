import { ReactNode, forwardRef } from 'react';

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
}

const Section = forwardRef<HTMLElement, SectionProps>(({ children, id, className = '' }, ref) => {
  return (
    <section 
      ref={ref}
      id={id} 
      className={`min-h-screen w-full flex flex-col justify-center py-24 px-6 md:px-12 max-w-5xl mx-auto ${className}`}
    >
      {children}
    </section>
  );
});

Section.displayName = 'Section';
export default Section;
