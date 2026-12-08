import { useState } from 'react';
import { CoursesAvailableSection } from './components/CoursesAvailableSection';
import {
  FlexibleScheduleSection,
  type PreselectedProgram,
} from './components/FlexibleScheduleSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LiteratureSection } from './components/LiteratureSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';

export default function App() {
  const [preselected, setPreselected] = useState<PreselectedProgram | null>(null);

  const scrollToBooking = () => {
    const target = document.getElementById('schedule-fees');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCourse = (courseId: string, trackNote?: string) => {
    setPreselected({ programId: courseId, note: trackNote });
    scrollToBooking();
  };

  const handleSelectPrimarySubject = (subject: 'english' | 'urdu') => {
    setPreselected({
      programId: subject === 'english' ? 'english-primary' : 'urdu-primary',
    });
    scrollToBooking();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection onBookTrialClick={scrollToBooking} />
        <CoursesAvailableSection onSelectCourse={handleSelectCourse} />
        <LiteratureSection onSelectPrimarySubject={handleSelectPrimarySubject} />
        <HowItWorksSection />
        <FlexibleScheduleSection preselected={preselected} />
        <ReviewsSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
