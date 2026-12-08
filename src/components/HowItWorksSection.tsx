import { MessageCircle } from 'lucide-react';
import { ACADEMY_CONTACT, getWhatsAppUrl } from '../data/academyData';

export function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Choose Course & Flexible Time Slot',
      description:
        'Select your Quran, Islamic Studies, or Primary level English & Urdu course and pick 2, 3, or 5 days per week in your local timezone.',
    },
    {
      number: '02',
      title: 'Attend 3 Free Trial Classes',
      description:
        'Meet your certified teacher in a live 1-on-1 trial session to assess reading level, Tajweed rules, or school grade textbooks—before paying anything.',
    },
    {
      number: '03',
      title: 'Receive Daily WhatsApp Progress Updates',
      description:
        'Stay informed after each session with daily Sabaq notes, Tajweed revision recordings, or grade homework feedback sent directly to WhatsApp.',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#B45309] mb-2">
              Simple Admission Process
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] text-balance">
              Start Your 1-on-1 Classes in Three Clear Steps
            </h2>
          </div>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173B5E] rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <MessageCircle className="w-4 h-4 text-amber-300" />
            <span>Message {ACADEMY_CONTACT.phoneDisplay}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 sm:p-7"
            >
              <p className="text-sm font-bold text-[#B45309] tabular-nums mb-3">
                {step.number}.
              </p>
              <h3 className="font-display text-xl font-bold text-[#0F2942] mb-2.5">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
