import { MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_CONTACT, getWhatsAppUrl } from '../data/academyData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookTrialClick: () => void;
}

export function HeroSection({ onBookTrialClick }: HeroSectionProps) {
  return (
    <section id="top" className="relative bg-[#0F2942] text-white border-b border-slate-200">
      {/* Full-bleed atmospheric backdrop with measured dark sapphire scrim */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src="/src/assets/images/hero_quran_academy_1796747097875.jpg"
            alt="Sunlit study room at Al-Ilm Educational Academy with an open Quran on a wooden bookstand"
            fallbackTitle="Al-Ilm Educational Academy"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0F2942]/95 via-[#0F2942]/88 to-[#0F2942]/65"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide mb-4">
              Live 1-on-1 Online Classes · Certified Teachers · Flexible Student Timings
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.12] font-bold tracking-tight text-white text-balance mb-5">
              Learn Quran with Tajweed &amp; Master English &amp; Urdu Online
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl mb-8">
              Al-Ilm Educational Academy provides personalized one-on-one classes in Noorani Qaida,
              Tajweed, Complete Alima, Islamic Foundations, and Primary level English &amp; Urdu—at
              timings tailored to your routine.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onBookTrialClick}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0F2942] bg-white hover:bg-slate-100 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
              >
                Book 3-Day Free Trial
              </button>

              <a
                href={ACADEMY_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-amber-200 hover:text-white transition-colors whitespace-nowrap shrink-0 px-2 py-2"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">{ACADEMY_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Trust Strip Below Hero */}
      <div className="bg-white text-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Free Evaluation</p>
            <p className="text-base sm:text-lg font-bold text-[#0F2942]">
              3-Day Free Trial Classes
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">All Standard Courses</p>
            <p className="text-base sm:text-lg font-bold text-[#0F2942] tabular-nums">
              PKR 4,000 / mo
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Complete Alima Course</p>
            <p className="text-base sm:text-lg font-bold text-[#0F2942] tabular-nums">
              PKR 5,000 / mo
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">Class Duration &amp; Schedule</p>
            <p className="text-base sm:text-lg font-bold text-[#0F2942]">
              30 Min · Flexible Timings
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
