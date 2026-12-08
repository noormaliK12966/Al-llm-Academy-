import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { COURSE_CARDS, getWhatsAppUrl, type CourseCardItem } from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface CoursesAvailableSectionProps {
  onSelectCourse: (courseId: string, trackNote?: string) => void;
}

export function CoursesAvailableSection({ onSelectCourse }: CoursesAvailableSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'quran' | 'literature'>('all');
  const [selectedTajweedTrack, setSelectedTajweedTrack] = useState<string>('3-Month Intensive');

  const visibleCourses =
    activeFilter === 'all'
      ? COURSE_CARDS
      : COURSE_CARDS.filter((course) => course.category === activeFilter);

  const buildCourseWhatsAppMessage = (course: CourseCardItem) => {
    const trackDetail =
      course.id === 'short-tajweed-3-6' ? ` (${selectedTajweedTrack})` : '';
    return `Assalamu Alaikum Al-Ilm Educational Academy, I am interested in "${course.title}${trackDetail}" (${course.monthlyFeeLabel}) and would like to schedule a 3-day free trial.`;
  };

  return (
    <section id="courses-available" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#B45309] mb-2">
              Courses Available · 1-on-1 Live Instruction
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] text-balance">
              Quranic Studies, Islamic Foundations &amp; English &amp; Urdu (Grades 1–5)
            </h2>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-white text-[#0F2942] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              All Courses ({COURSE_CARDS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('quran')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === 'quran'
                  ? 'bg-white text-[#0F2942] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              Quran &amp; Islamic (6)
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('literature')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeFilter === 'literature'
                  ? 'bg-white text-[#0F2942] shadow-sm'
                  : 'text-slate-600 hover:text-[#0F2942]'
              }`}
            >
              English &amp; Urdu (2)
            </button>
          </div>
        </div>

        {/* Proper Uniform Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCourses.map((course) => (
            <article
              key={course.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-slate-300 transition-colors"
            >
              <div>
                {/* Card Visual Header */}
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ResilientImage
                    src={course.image}
                    alt={course.imageAlt}
                    fallbackTitle={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6">
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2.5">
                    <span className="font-semibold text-[#B45309] tabular-nums">
                      {course.indexNumber}.
                    </span>
                    <span>{course.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.durationLabel}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0F2942] mb-2">
                    {course.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 mb-4">{course.summary}</p>

                  {/* Optional 3 & 6 Month Track Switcher */}
                  {course.tracks && (
                    <div className="mb-4">
                      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg mb-2">
                        {course.tracks.map((track) => (
                          <button
                            key={track.label}
                            type="button"
                            onClick={() => setSelectedTajweedTrack(track.label)}
                            className={`flex-1 px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap truncate cursor-pointer ${
                              selectedTajweedTrack === track.label
                                ? 'bg-white text-[#0F2942] shadow-sm'
                                : 'text-slate-600 hover:text-[#0F2942]'
                            }`}
                          >
                            {track.label}
                          </button>
                        ))}
                      </div>
                      <p className="text-xs text-slate-500">
                        {course.tracks.find((t) => t.label === selectedTajweedTrack)?.detail}
                      </p>
                    </div>
                  )}

                  <ul className="list-disc pl-4 marker:text-[#B45309] space-y-1.5 text-sm text-slate-700">
                    {course.highlights.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer: Price + Direct WhatsApp & Schedule Trial */}
              <div className="px-6 py-5 bg-slate-50 border-t border-slate-200">
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-slate-500">Monthly Tuition</span>
                  <span className="text-base font-bold text-[#0F2942] tabular-nums">
                    {course.monthlyFeeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={getWhatsAppUrl(buildCourseWhatsAppMessage(course))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectCourse(
                        course.id,
                        course.id === 'short-tajweed-3-6' ? selectedTajweedTrack : undefined
                      )
                    }
                    className="inline-flex items-center justify-center px-3 py-2.5 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 hover:border-[#0F2942] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Book Free Trial
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
