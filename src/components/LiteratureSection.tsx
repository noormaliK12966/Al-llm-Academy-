import { MessageCircle } from 'lucide-react';
import { PRIMARY_SUBJECTS, getWhatsAppUrl } from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface LiteratureSectionProps {
  onSelectPrimarySubject: (subject: 'english' | 'urdu') => void;
}

export function LiteratureSection({ onSelectPrimarySubject }: LiteratureSectionProps) {
  return (
    <section id="primary-academics" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Split: Overview + Study Desk Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-12">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#B45309] mb-2">
              Primary Level Academics · Grades 1–5
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] text-balance mb-4">
              English &amp; Urdu Coaching for Grades 1–5
            </h2>
            <p className="text-base leading-relaxed text-slate-600 mb-6">
              We offer supportive 1-on-1 tuition for Grades 1–5 students to strengthen their reading
              fluency, everyday vocabulary, basic grammar, spelling, and neat writing in both
              English and Urdu—working comfortably alongside whatever study materials your child uses
              at a flexible weekly schedule.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={getWhatsAppUrl(
                  'Assalamu Alaikum Al-Ilm Educational Academy, I would like information about English & Urdu classes for Grades 1–5.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onSelectPrimarySubject('english')}
                className="px-4 py-2.5 text-sm font-semibold text-[#0F2942] bg-white border border-slate-300 hover:border-[#0F2942] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book English (1–5)
              </button>

              <button
                type="button"
                onClick={() => onSelectPrimarySubject('urdu')}
                className="px-4 py-2.5 text-sm font-semibold text-[#0F2942] bg-white border border-slate-300 hover:border-[#0F2942] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Urdu (1–5)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <ResilientImage
              src="/src/assets/images/english_urdu_literature_1796747098756.jpg"
              alt="Primary English and Urdu notebooks and study books on a sunlit wooden desk"
              fallbackTitle="Primary English & Urdu"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
        </div>

        {/* Two-Column General Overview Cards for Primary English & Primary Urdu */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PRIMARY_SUBJECTS.map((subject) => (
            <div
              key={subject.id}
              className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="pb-4 mb-5 border-b border-slate-200">
                  <p className="text-xs font-medium text-[#B45309] mb-1">{subject.subtitle}</p>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F2942]">
                      {subject.title}
                    </h3>
                    <span className="text-xs sm:text-sm font-bold text-[#0F2942] tabular-nums">
                      PKR 4,000 / mo
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 tabular-nums">{subject.feeLabel}</p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 mb-5">{subject.summary}</p>

                <div className="mb-6">
                  <p className="text-xs font-semibold text-[#0F2942] mb-2.5">
                    What Students Learn
                  </p>
                  <ul className="list-disc pl-4 marker:text-[#B45309] space-y-2">
                    {subject.coreSkills.map((skill) => (
                      <li key={skill} className="text-sm text-slate-700 pl-1">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 mb-6">
                  <p className="text-xs font-semibold text-[#0F2942] mb-2">Teaching Approach</p>
                  <ul className="space-y-1.5">
                    {subject.learningApproach.map((item) => (
                      <li key={item} className="text-xs sm:text-sm text-slate-600">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                <a
                  href={getWhatsAppUrl(
                    `Assalamu Alaikum Al-Ilm Educational Academy, I would like to book a free trial for ${subject.title} (${subject.feeLabel}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onSelectPrimarySubject(subject.id)}
                  className="px-4 py-2 text-xs font-semibold text-[#0F2942] bg-white border border-slate-300 hover:border-[#0F2942] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Select for Trial
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
