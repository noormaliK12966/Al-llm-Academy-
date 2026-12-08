export interface CourseCardItem {
  id: string;
  indexNumber: string;
  title: string;
  category: 'quran' | 'literature';
  categoryLabel: string;
  monthlyFeeLabel: string;
  monthlyFeePkr: number;
  durationLabel: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  tracks?: {
    label: string;
    detail: string;
  }[];
}

export interface PrimarySubjectOverview {
  id: 'english' | 'urdu';
  title: string;
  subtitle: string;
  feeLabel: string;
  summary: string;
  coreSkills: string[];
  learningApproach: string[];
}

export interface ReviewItem {
  id: string;
  reviewerName: string;
  roleAndLocation: string;
  category: 'quran' | 'literature';
  courseName: string;
  rating: number;
  outcomeSummary: string;
  quote: string;
  dateLabel: string;
  photo: string;
  photoAlt: string;
}

export const ACADEMY_CONTACT = {
  name: 'Al-Ilm Educational Academy',
  phoneDisplay: '+92 370 5797717',
  phoneHref: 'tel:+923705797717',
  whatsappNumber: '923705797717',
  whatsappBaseUrl: 'https://wa.me/923705797717',
  email: 'admissions@alilmacademy.edu.pk',
  scheduleNote: 'Flexible 24/7 class timings across PKT, UK, UAE & North America',
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    message ??
    'Assalamu Alaikum Al-Ilm Educational Academy, I would like information about your courses and 3-day free trial classes.';
  return `${ACADEMY_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(defaultMsg)}`;
}

export const COURSE_CARDS: CourseCardItem[] = [
  {
    id: 'noorani-qaida',
    indexNumber: '01',
    title: 'Noorani Qaida for Beginners',
    category: 'quran',
    categoryLabel: 'Quran Foundation',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · 3–5 months',
    image: '/src/assets/images/course_noorani_qaida_1796747515528.jpg',
    imageAlt: 'Open Arabic alphabet primer book for beginners with wooden pointer on desk',
    summary:
      'Step-by-step Arabic letter recognition, Makharij foundations, Harakaat, Tanween, and word joining so kids and beginners transition smoothly to Quran reading.',
    highlights: [
      'Individual Arabic letters & compound forms',
      'Harakaat, Sukoon, Tashdeed & Madd rules',
      'Early Noon Sakinah & Qalqalah practice',
      'Regular WhatsApp lesson progress reports',
    ],
  },
  {
    id: 'quran-reading-tajweed',
    indexNumber: '02',
    title: 'Quran Reading with Tajweed',
    category: 'quran',
    categoryLabel: 'Quran Recitation',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · Flexible pace',
    image: '/src/assets/images/quran_tajweed_study_1796747098051.jpg',
    imageAlt: 'Open Tajweed Quran and Arabic articulation notes beside a window',
    summary:
      'Live 1-on-1 Nazra recitation across all 30 Juz with real-time correction of Makharij, Sifaat, Waqf (stopping rules), and rhythmic fluency.',
    highlights: [
      'Complete 30-Juz guided Mushaf recitation',
      'Applied Noon/Meem Sakinah & Madd mastery',
      'Stopping & starting rules (Ahkam al-Waqf)',
      'Voice-note revision prompts for daily practice',
    ],
  },
  {
    id: 'short-tajweed-3-6',
    indexNumber: '03',
    title: '3 & 6 Month Short Tajweed Course',
    category: 'quran',
    categoryLabel: 'Intensive Certification',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · 3 or 6 Months',
    image: '/src/assets/images/hero_quran_academy_1796747097875.jpg',
    imageAlt: 'Open Quran on a wooden bookstand inside a sunlit study room',
    summary:
      'Focused short-term program covering classical Tajweed theory and applied recitation. Choose the 3-month intensive or 6-month comprehensive schedule.',
    highlights: [
      '17 Makharij & permanent letter Sifaat',
      'Tafkheem, Tarqeeq, Idgham, Ikhfa & Qalb',
      'Applied recitation drills on Juz Amma & Baqarah',
      'End-of-course oral recitation assessment',
    ],
    tracks: [
      {
        label: '3-Month Intensive',
        detail: '5 classes/week (30 min) · Focused Makharij, Sifaat & Juz Amma application',
      },
      {
        label: '6-Month Comprehensive',
        detail: '3 classes/week (30 min) · Detailed Tuhfat-ul-Atfal rules & multi-Juz fluency',
      },
    ],
  },
  {
    id: 'complete-alima-course',
    indexNumber: '04',
    title: 'Complete Alima Course',
    category: 'quran',
    categoryLabel: 'Islamic Scholarship',
    monthlyFeePkr: 5000,
    monthlyFeeLabel: 'PKR 5,000 / month',
    durationLabel: '30 min/class · Modular pace',
    image: '/src/assets/images/alima_islamic_books_1796747098702.jpg',
    imageAlt: 'Hardcover Arabic grammar and classical Islamic jurisprudence volumes',
    summary:
      'Structured classical Islamic scholarship curriculum covering Arabic grammar (Nahw & Sarf), Quranic Tafseer, Hadith sciences, and Fiqh at a flexible student pace.',
    highlights: [
      'Arabic morphology (Sarf) & syntax (Nahw)',
      'Word-by-word Quran translation & Tafseer',
      'Hadith collections (Mishkat & Sahih) & Usool',
      'Comprehensive Fiqh & daily jurisprudence',
    ],
  },
  {
    id: 'noor-e-hidayat',
    indexNumber: '05',
    title: 'Noor-e-Hidayat Course',
    category: 'quran',
    categoryLabel: 'Spiritual & Practical',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · 4–6 months',
    image: '/src/assets/images/course_islamic_principles_1796747516302.jpg',
    imageAlt: 'Stack of Hadith, Sirah, Fiqh, and Tafsir volumes beside a notebook',
    summary:
      'Guided spiritual and practical Islamic program cultivating daily prophetic Akhlaq, authentic Masnoon Duas, Seerah insights, and complete Salah perfection.',
    highlights: [
      'Taharah & Sunnah method of daily Salah',
      'Memorization & meaning of 40+ Masnoon Duas',
      'Selected chapters from Seerah-un-Nabi (PBUH)',
      'Everyday Islamic character & etiquette',
    ],
  },
  {
    id: 'basic-principles-islam',
    indexNumber: '06',
    title: 'Basic Principles of Islam',
    category: 'quran',
    categoryLabel: 'Islamic Essentials',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · 3–6 months',
    image: '/src/assets/images/course_islamic_principles_1796747516302.jpg',
    imageAlt: 'Hardcover Islamic history and jurisprudence books with study notebook',
    summary:
      'Clear, structured grounding in core Islamic creed (Aqeedah), the Five Pillars, practical Wudu and prayer guidance, and essential short Surahs.',
    highlights: [
      'Six Articles of Faith & Five Pillars of Islam',
      'Practical step-by-step Wudu & Salah',
      'Short Surahs with simple Urdu/English meanings',
      'Prophetic stories & moral foundations',
    ],
  },
  {
    id: 'english-primary',
    indexNumber: '07',
    title: 'English Language (Primary Level · Grades 1–5)',
    category: 'literature',
    categoryLabel: 'Primary Academics',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · Flexible days',
    image: '/src/assets/images/course_urdu_english_books_1796747517247.jpg',
    imageAlt: 'English study books and lined notebook arranged on a wooden study desk',
    summary:
      'Gentle, foundational 1-on-1 English coaching for primary students focused on confident reading, everyday vocabulary, basic grammar, and neat writing.',
    highlights: [
      'Phonics, pronunciation & fluent story reading',
      'Core grammar, tenses & sentence building',
      'Guided comprehension & short paragraph writing',
      'Spelling, dictation & school homework support',
    ],
  },
  {
    id: 'urdu-primary',
    indexNumber: '08',
    title: 'Urdu Language (Primary Level · Grades 1–5)',
    category: 'literature',
    categoryLabel: 'Primary Academics',
    monthlyFeePkr: 4000,
    monthlyFeeLabel: 'PKR 4,000 / month',
    durationLabel: '30 min/class · Flexible days',
    image: '/src/assets/images/english_urdu_literature_1796747098756.jpg',
    imageAlt: 'Urdu study books and handwritten notebook on a bright study table',
    summary:
      'Supportive primary Urdu tuition helping young learners read fluently, write accurately with proper Imla, and express ideas clearly in simple Urdu.',
    highlights: [
      'Harf-shinaasi, word joining & fluent Urdu reading',
      'Imla (spelling) drills & clear handwriting practice',
      'Foundational Urdu Qawaid (grammar) & vocabulary',
      'Short stories, moral lessons & simple paragraphs',
    ],
  },
];

export const PRIMARY_SUBJECTS: PrimarySubjectOverview[] = [
  {
    id: 'english',
    title: 'Primary English Coaching',
    subtitle: 'Grades 1–5 · Reading, Grammar & Writing Foundations',
    feeLabel: 'PKR 4,000 / month · 30 min per class',
    summary:
      'Designed for primary school students who need steady, encouraging 1-on-1 guidance to read clearly, speak confidently, and build strong writing habits without classroom pressure.',
    coreSkills: [
      'Phonics reinforcement, sight words & fluent aloud reading',
      'Basic parts of speech, tenses, punctuation & sentence structure',
      'Short comprehension passages & everyday vocabulary expansion',
      'Guided paragraph writing, picture descriptions & spelling drills',
    ],
    learningApproach: [
      'Tutors adapt smoothly to whatever textbook or school reader the child already uses at home.',
      'Step-by-step weekly dictation and conversational practice during live classes.',
      'Flexible class times built around school homework and family routines.',
    ],
  },
  {
    id: 'urdu',
    title: 'Primary Urdu Coaching',
    subtitle: 'Grades 1–5 · Reading Fluency, Imla & Basic Qawaid',
    feeLabel: 'PKR 4,000 / month · 30 min per class',
    summary:
      'Ideal for both local students and overseas families who want their children to read, understand, and write Urdu comfortably from an early age.',
    coreSkills: [
      'Letter joining (Jor-Tor), pronunciation & smooth Urdu reading',
      'Imla (orthography) accuracy & neat Urdu script practice',
      'Basic Urdu Qawaid: Wahid/Jama, Muzakkar/Muannas & opposites',
      'Simple sentence framing, short Mazmoon writing & story reading',
    ],
    learningApproach: [
      'Patient, child-friendly pacing tailored to each student’s comfort with spoken and written Urdu.',
      'Visual reading passages and regular dictation exercises to build confidence.',
      'Consistent parent updates on reading progress and weekly milestones.',
    ],
  },
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    reviewerName: 'Mrs. Ayesha Tariq',
    roleAndLocation: 'Parent of 8-year-old · Lahore, Pakistan',
    category: 'quran',
    courseName: 'Noorani Qaida & Quran Reading with Tajweed',
    rating: 5,
    outcomeSummary: 'Completed Noorani Qaida in 4 months and now reads Surah Yaseen fluently',
    quote:
      'Before joining Al-Ilm Educational Academy, my son struggled to distinguish heavy and light letters. His teacher adjusted class timings around school exams and patiently corrected every Makhraj. Within four months he transitioned into the Mushaf with genuine confidence.',
    dateLabel: 'October 2026',
    photo: '/src/assets/images/review_parent_quran_1796747515592.jpg',
    photoAlt: 'Mother smiling with her eight-year-old son over open study books at home',
  },
  {
    id: 'rev-2',
    reviewerName: 'Zainab Mansoor',
    roleAndLocation: 'University Student · Birmingham, UK',
    category: 'quran',
    courseName: '3 & 6 Month Short Tajweed Course',
    rating: 5,
    outcomeSummary: 'Mastered Noon Sakinah & Madd rules in the 3-month intensive track',
    quote:
      'I needed a structured Tajweed refresher that fit around my university lectures in the UK. Having dedicated 1-on-1 sessions at 7:00 PM GMT made all the difference—every rule was practiced directly inside Juz Amma rather than memorized abstractly.',
    dateLabel: 'November 2026',
    photo: '/src/assets/images/review_student_tajweed_1796747515807.jpg',
    photoAlt: 'University student smiling in a sunlit study library with bookshelves behind',
  },
  {
    id: 'rev-3',
    reviewerName: 'Mr. Salman Qureshi',
    roleAndLocation: 'Parent of Grade 4 Student · Rawalpindi, Pakistan',
    category: 'literature',
    courseName: 'Primary English & Urdu Coaching (Grades 1–5)',
    rating: 5,
    outcomeSummary: 'Built fluent Urdu reading and confident English sentence writing in one term',
    quote:
      'Our daughter used to hesitate whenever she had to read Urdu aloud or write short English paragraphs on her own. With patient 1-on-1 guidance, her spelling, handwriting, and reading confidence improved visibly within a few months.',
    dateLabel: 'November 2026',
    photo: '/src/assets/images/review_parent_literature_1796747516023.jpg',
    photoAlt: 'Father smiling beside his daughter as she writes in her English and Urdu notebooks',
  },
  {
    id: 'rev-4',
    reviewerName: 'Sadia Farooq',
    roleAndLocation: 'Alima Track Student · Islamabad, Pakistan',
    category: 'quran',
    courseName: 'Complete Alima Course & Noor-e-Hidayat',
    rating: 5,
    outcomeSummary: 'Completed Year 1 Arabic Sarf & Nahw with flexible evening classes',
    quote:
      'Joining an in-person madrasa was impossible with my family schedule. Al-Ilm Educational Academy gave me a quiet, disciplined 1-on-1 Alima curriculum in Arabic grammar, Tafseer, and Fiqh without forcing rigid batch timings.',
    dateLabel: 'September 2026',
    photo: '/src/assets/images/alima_islamic_books_1796747098702.jpg',
    photoAlt: 'Classical Islamic studies volumes stacked beside handwritten Arabic notes',
  },
  {
    id: 'rev-5',
    reviewerName: 'Dr. Hina Waqas',
    roleAndLocation: 'Parent of Grade 2 & Grade 5 Students · Sharjah, UAE',
    category: 'literature',
    courseName: 'Primary English & Urdu (Grades 1–5)',
    rating: 5,
    outcomeSummary: 'Both children now read Urdu stories independently and write neat paragraphs',
    quote:
      'Living in the UAE, we worried our young children would fall behind in proper Urdu reading and Imla. The tutors combine primary English reading and Urdu basics gently, and rescheduling during travel has always been effortless.',
    dateLabel: 'October 2026',
    photo: '/src/assets/images/course_urdu_english_books_1796747517247.jpg',
    photoAlt: 'English and Urdu study books on a sunlit wooden desk',
  },
  {
    id: 'rev-6',
    reviewerName: 'Mrs. Sana Siddiqui',
    roleAndLocation: 'Parent of Grade 3 Student · Karachi, Pakistan',
    category: 'literature',
    courseName: 'Primary English Grammar & Urdu Reading',
    rating: 5,
    outcomeSummary: 'Noticeable jump in reading fluency, dictation accuracy & school test confidence',
    quote:
      'Instead of rushing through chapters, the teacher focused on my child’s basics—phonics, simple tenses in English, and clear Jor-Tor and Imla in Urdu. Homework time at home is so much calmer now.',
    dateLabel: 'August 2026',
    photo: '/src/assets/images/english_urdu_literature_1796747098756.jpg',
    photoAlt: 'Open study notebook with English and Urdu practice work on a wooden desk',
  },
];

export const TIMEZONES = [
  'PKT (Pakistan Standard Time)',
  'GMT / BST (United Kingdom)',
  'GST (UAE & Gulf)',
  'EST / PST (USA & Canada)',
];

export const TIME_WINDOWS = [
  'Morning (8:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 8:00 PM)',
  'Late Evening (8:00 PM – 11:30 PM)',
];

export const FREQUENCY_OPTIONS = [
  { id: '2-days', label: '2 Days / Week (Weekends)' },
  { id: '3-days', label: '3 Days / Week (Alternate)' },
  { id: '5-days', label: '5 Days / Week (Mon–Fri)' },
];

export const DURATION_OPTIONS = ['30 Minutes'];
