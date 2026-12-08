import { MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_CONTACT, getWhatsAppUrl } from '../data/academyData';

export function Footer() {
  return (
    <footer id="contact" className="bg-white text-slate-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-[#0F2942] mb-3">
              Al-Ilm Educational Academy
            </p>
            <p className="text-sm leading-relaxed text-slate-600 max-w-sm mb-4">
              Dedicated 1-on-1 online instruction in Quran Reading with Tajweed, Noorani Qaida,
              Alima studies, Islamic fundamentals, and Primary level English &amp; Urdu coaching.
            </p>
            <p className="text-xs text-slate-500">{ACADEMY_CONTACT.scheduleNote}</p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-[#0F2942] mb-3">Courses &amp; Programs</p>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="#courses-available" className="hover:text-[#0F2942] transition-colors">
                  Noorani Qaida &amp; Tajweed
                </a>
              </li>
              <li>
                <a href="#courses-available" className="hover:text-[#0F2942] transition-colors">
                  3 &amp; 6 Month Tajweed
                </a>
              </li>
              <li>
                <a href="#courses-available" className="hover:text-[#0F2942] transition-colors">
                  Complete Alima Course
                </a>
              </li>
              <li>
                <a href="#courses-available" className="hover:text-[#0F2942] transition-colors">
                  Noor-e-Hidayat &amp; Basic Islam
                </a>
              </li>
              <li>
                <a href="#primary-academics" className="hover:text-[#0F2942] transition-colors">
                  English &amp; Urdu (Grades 1–5)
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-[#0F2942] mb-3">Admissions &amp; WhatsApp</p>
            <div className="space-y-3 text-sm">
              <a
                href={ACADEMY_CONTACT.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B45309]" />
                <span>{ACADEMY_CONTACT.phoneDisplay}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp Now</span>
              </a>

              <p className="text-xs text-slate-500 pt-1">
                Free 3-day trial classes available for all new students before monthly tuition
                enrollment.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Al-Ilm Educational Academy. All rights reserved.</p>
          <p className="tabular-nums">Direct Support: {ACADEMY_CONTACT.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
