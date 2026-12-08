import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import {
  ACADEMY_CONTACT,
  COURSE_CARDS,
  DURATION_OPTIONS,
  FREQUENCY_OPTIONS,
  TIMEZONES,
  TIME_WINDOWS,
  getWhatsAppUrl,
} from '../data/academyData';

export interface PreselectedProgram {
  programId: string;
  note?: string;
}

interface FlexibleScheduleSectionProps {
  preselected?: PreselectedProgram | null;
}

interface BookingReceipt {
  id: string;
  studentName: string;
  contactValue: string;
  programLabel: string;
  monthlyFee: string;
  scheduleSummary: string;
}

const BOOKING_STORAGE_KEY = 'al_ilm_trial_bookings_v3';

const ALL_PROGRAM_OPTIONS = [
  ...COURSE_CARDS.filter((c) => c.category === 'quran').map((c) => ({
    id: c.id,
    label: c.title,
    fee: c.monthlyFeePkr,
    group: 'Quran & Islamic Studies',
  })),
  {
    id: 'english-primary',
    label: 'English Language (Primary Level · Grades 1–5)',
    fee: 4000,
    group: 'Primary English & Urdu',
  },
  {
    id: 'urdu-primary',
    label: 'Urdu Language (Primary Level · Grades 1–5)',
    fee: 4000,
    group: 'Primary English & Urdu',
  },
];

export function FlexibleScheduleSection({ preselected }: FlexibleScheduleSectionProps) {
  const [selectedProgramId, setSelectedProgramId] = useState<string>('quran-reading-tajweed');
  const [trackNote, setTrackNote] = useState<string>('');
  const [frequency, setFrequency] = useState<string>(FREQUENCY_OPTIONS[2].label);
  const duration = DURATION_OPTIONS[0];
  const [timezone, setTimezone] = useState<string>(TIMEZONES[0]);
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[2]);
  const [studentName, setStudentName] = useState('');
  const [contactValue, setContactValue] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<BookingReceipt | null>(null);

  useEffect(() => {
    if (preselected) {
      setSelectedProgramId(preselected.programId);
      setTrackNote(preselected.note ?? '');
      setReceipt(null);
    }
  }, [preselected]);

  const currentProgram =
    ALL_PROGRAM_OPTIONS.find((p) => p.id === selectedProgramId) ?? ALL_PROGRAM_OPTIONS[0];

  const buildWhatsAppMessage = () => {
    return [
      `Assalamu Alaikum Al-Ilm Educational Academy,`,
      `I would like to book a 3-day free trial class.`,
      studentName.trim() ? `Student Name: ${studentName.trim()}` : null,
      contactValue.trim() ? `Contact: ${contactValue.trim()}` : null,
      `Course: ${currentProgram.label}${trackNote ? ` (${trackNote})` : ''}`,
      `Monthly Tuition: PKR ${currentProgram.fee.toLocaleString()}/month`,
      `Flexible Schedule: ${frequency}, ${duration} per session`,
      `Preferred Timing: ${timeWindow} (${timezone})`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = studentName.trim();
    const trimmedContact = contactValue.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter the student or parent full name.');
      return;
    }

    const phoneRegex = /^[+]?[\d\s()-]{8,20}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!phoneRegex.test(trimmedContact) && !emailRegex.test(trimmedContact)) {
      setErrorMessage('Please enter a valid phone number or email address.');
      return;
    }

    const newReceipt: BookingReceipt = {
      id: `TRIAL-${Date.now().toString().slice(-5)}`,
      studentName: trimmedName,
      contactValue: trimmedContact,
      programLabel: `${currentProgram.label}${trackNote ? ` (${trackNote})` : ''}`,
      monthlyFee: `PKR ${currentProgram.fee.toLocaleString()} / month`,
      scheduleSummary: `${frequency} · ${duration} · ${timeWindow} (${timezone})`,
    };

    try {
      const existingRaw = localStorage.getItem(BOOKING_STORAGE_KEY);
      const existing: BookingReceipt[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(BOOKING_STORAGE_KEY, JSON.stringify([newReceipt, ...existing]));
    } catch {
      // Ignore storage errors cleanly
    }

    setReceipt(newReceipt);
  };

  return (
    <section
      id="schedule-fees"
      className="py-16 lg:py-20 bg-[#0F2942] text-white border-b border-slate-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Flexible Scheduling & Tuition Table */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide mb-2">
              Student-Centered Scheduling &amp; Transparent Tuition
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
              Flexible Class Timings Built Around Your Routine
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300 mb-8">
              School exams, work shifts, or overseas timezones never block your learning. Students
              choose their preferred days, class duration, and morning or evening time window—with
              easy rescheduling whenever needed.
            </p>

            {/* Transparent Fee Table */}
            <div className="bg-[#163656] border border-white/10 rounded-xl p-6 mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-amber-300" />
                <h3 className="text-sm font-semibold text-white tracking-wide">
                  Monthly Tuition Schedule
                </h3>
              </div>

              <div className="divide-y divide-white/10 text-sm">
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">
                      Quran Reading with Tajweed, 3/6 Month Tajweed &amp; Noorani Qaida
                    </p>
                    <p className="text-xs text-slate-300">
                      30 min 1-on-1 live classes · Flexible schedule
                    </p>
                  </div>
                  <span className="font-bold text-amber-300 tabular-nums whitespace-nowrap">
                    PKR 4,000 / mo
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">
                      Noor-e-Hidayat &amp; Basic Principles of Islam
                    </p>
                    <p className="text-xs text-slate-300">
                      30 min 1-on-1 live classes · Flexible schedule
                    </p>
                  </div>
                  <span className="font-bold text-amber-300 tabular-nums whitespace-nowrap">
                    PKR 4,000 / mo
                  </span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">Complete Alima Course</p>
                    <p className="text-xs text-slate-300">
                      30 min 1-on-1 classes · Arabic Sarf &amp; Nahw, Tafseer, Hadith &amp; Fiqh
                    </p>
                  </div>
                  <span className="font-bold text-amber-300 tabular-nums whitespace-nowrap">
                    PKR 5,000 / mo
                  </span>
                </div>
                <div className="pt-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">
                      Primary English or Urdu (Grades 1–5)
                    </p>
                    <p className="text-xs text-slate-300">
                      30 min 1-on-1 classes · Reading, grammar &amp; writing
                    </p>
                  </div>
                  <span className="font-bold text-amber-300 tabular-nums whitespace-nowrap">
                    PKR 4,000 / mo
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200">
              <a
                href={ACADEMY_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-amber-300 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-amber-300" />
                <span>Call {ACADEMY_CONTACT.phoneDisplay}</span>
              </a>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-amber-300 hover:text-amber-200 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Trial & Schedule Planner Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl p-6 sm:p-8 border border-slate-200">
            {receipt ? (
              <div className="py-4">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-emerald-700">
                      Trial Request Saved · Reference {receipt.id}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-[#0F2942]">
                      JazakAllahu Khayran, {receipt.studentName}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-slate-600 mb-6">
                  Click the button below to open WhatsApp directly with your pre-filled trial
                  schedule and confirm your class timings with our admissions desk.
                </p>

                <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-5 space-y-2.5 text-sm mb-6">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Course</span>
                    <span className="font-semibold text-[#0F2942] text-right">
                      {receipt.programLabel}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Monthly Tuition</span>
                    <span className="font-semibold text-[#0F2942] tabular-nums">
                      {receipt.monthlyFee}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Flexible Schedule</span>
                    <span className="font-medium text-slate-800 text-right">
                      {receipt.scheduleSummary}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">Contact</span>
                    <span className="font-medium text-slate-800">{receipt.contactValue}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={getWhatsAppUrl(buildWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp ({ACADEMY_CONTACT.phoneDisplay})</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="px-4 py-3 text-sm font-medium text-[#0F2942] border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  >
                    Book Another Student
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 mb-6 border-b border-slate-200">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0F2942]">
                      Customize Your Free Trial &amp; Schedule
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      3 free trial classes · Pick your own time period and pace
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Selected Fee</p>
                    <p className="text-lg font-bold text-[#B45309] tabular-nums">
                      PKR {currentProgram.fee.toLocaleString()} / mo
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Course Selector */}
                  <div>
                    <label
                      htmlFor="trial-course"
                      className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                    >
                      1. Select Course or Primary Subject
                    </label>
                    <select
                      id="trial-course"
                      value={selectedProgramId}
                      onChange={(e) => {
                        setSelectedProgramId(e.target.value);
                        setTrackNote('');
                      }}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0F2942]"
                    >
                      <optgroup label="Quran & Islamic Studies (PKR 4,000 – 5,000)">
                        {ALL_PROGRAM_OPTIONS.filter(
                          (o) => o.group === 'Quran & Islamic Studies'
                        ).map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label} — PKR {opt.fee.toLocaleString()}/mo
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Primary English & Urdu (PKR 4,000)">
                        {ALL_PROGRAM_OPTIONS.filter(
                          (o) => o.group === 'Primary English & Urdu'
                        ).map((opt) => (
                          <option key={opt.id} value={opt.id}>
                            {opt.label} — PKR {opt.fee.toLocaleString()}/mo
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    {trackNote && (
                      <p className="text-xs text-[#B45309] font-medium mt-1.5">
                        Selected Track: {trackNote}
                      </p>
                    )}
                  </div>

                  {/* Frequency & Duration */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="trial-frequency"
                        className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                      >
                        2. Weekly Frequency (Flexible)
                      </label>
                      <select
                        id="trial-frequency"
                        value={frequency}
                        onChange={(e) => setFrequency(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0F2942]"
                      >
                        {FREQUENCY_OPTIONS.map((opt) => (
                          <option key={opt.id} value={opt.label}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-semibold text-[#0F2942] mb-1.5">
                        3. Class Duration
                      </span>
                      <div className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg font-medium text-[#0F2942] tabular-nums">
                        30 Minutes per Class
                      </div>
                    </div>
                  </div>

                  {/* Timezone & Time Window */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="trial-timezone"
                        className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                      >
                        4. Your Timezone
                      </label>
                      <select
                        id="trial-timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0F2942]"
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="trial-window"
                        className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                      >
                        5. Preferred Time Window
                      </label>
                      <select
                        id="trial-window"
                        value={timeWindow}
                        onChange={(e) => setTimeWindow(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#0F2942]"
                      >
                        {TIME_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Student Name & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="student-name"
                        className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                      >
                        6. Student / Parent Full Name
                      </label>
                      <input
                        id="student-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="e.g. Fatima Zahra"
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F2942]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-input"
                        className="block text-xs font-semibold text-[#0F2942] mb-1.5"
                      >
                        7. WhatsApp Number or Email
                      </label>
                      <input
                        id="contact-input"
                        type="text"
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        placeholder="+92 300 1234567 or email"
                        required
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#0F2942]"
                      />
                    </div>
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={getWhatsAppUrl(buildWhatsAppMessage())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[210px] inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-semibold text-white bg-[#B45309] hover:bg-[#92400E] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat &amp; Book on WhatsApp</span>
                    </a>
                    <button
                      type="submit"
                      className="py-3 px-5 text-sm font-semibold text-[#0F2942] border border-[#0F2942] hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Save Trial Request
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
