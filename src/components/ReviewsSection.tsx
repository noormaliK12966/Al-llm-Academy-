import { useEffect, useState, type FormEvent } from 'react';
import { Star } from 'lucide-react';
import { INITIAL_REVIEWS, type ReviewItem } from '../data/academyData';
import { ResilientImage } from './ResilientImage';

const REVIEWS_STORAGE_KEY = 'al_ilm_academy_reviews_v2';

export function ReviewsSection() {
  const [filter, setFilter] = useState<'all' | 'quran' | 'literature'>('all');
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [showForm, setShowForm] = useState(false);

  const [reviewerName, setReviewerName] = useState('');
  const [roleAndLocation, setRoleAndLocation] = useState('');
  const [category, setCategory] = useState<'quran' | 'literature'>('quran');
  const [courseName, setCourseName] = useState('');
  const [outcomeSummary, setOutcomeSummary] = useState('');
  const [quote, setQuote] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed: ReviewItem[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReviews([...parsed, ...INITIAL_REVIEWS]);
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const filteredReviews =
    filter === 'all' ? reviews : reviews.filter((review) => review.category === filter);

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!reviewerName.trim() || !courseName.trim() || quote.trim().length < 15) {
      setFormError('Please provide your name, course taken, and a short reflection (15+ characters).');
      return;
    }

    const defaultPhoto =
      category === 'quran'
        ? '/src/assets/images/quran_tajweed_study_1796747098051.jpg'
        : '/src/assets/images/english_urdu_literature_1796747098756.jpg';

    const newItem: ReviewItem = {
      id: `user-rev-${Date.now()}`,
      reviewerName: reviewerName.trim(),
      roleAndLocation: roleAndLocation.trim() || 'Verified Student / Parent',
      category,
      courseName: courseName.trim(),
      rating: 5,
      outcomeSummary: outcomeSummary.trim() || 'Completed flexible 1-on-1 classes',
      quote: quote.trim(),
      dateLabel: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      photo: defaultPhoto,
      photoAlt: `${reviewerName.trim()} review for ${courseName.trim()}`,
    };

    const updatedAll = [newItem, ...reviews];
    setReviews(updatedAll);

    try {
      const userAddedOnly = updatedAll.filter((r) => r.id.startsWith('user-rev-'));
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(userAddedOnly));
    } catch {
      // Ignore storage write errors
    }

    setReviewerName('');
    setRoleAndLocation('');
    setCourseName('');
    setOutcomeSummary('');
    setQuote('');
    setShowForm(false);
    setFilter(category);
  };

  return (
    <section id="reviews" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#B45309] mb-2">
              Verified Student &amp; Parent Reviews
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F2942] text-balance">
              Real Family Stories Across Quran &amp; English &amp; Urdu (Grades 1–5)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === 'all'
                    ? 'bg-white text-[#0F2942] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                All Reviews
              </button>
              <button
                type="button"
                onClick={() => setFilter('quran')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === 'quran'
                    ? 'bg-white text-[#0F2942] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                Quran &amp; Islamic
              </button>
              <button
                type="button"
                onClick={() => setFilter('literature')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === 'literature'
                    ? 'bg-white text-[#0F2942] shadow-sm'
                    : 'text-slate-600 hover:text-[#0F2942]'
                }`}
              >
                English &amp; Urdu
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="px-3.5 py-2 text-xs font-semibold text-[#0F2942] border border-slate-300 bg-white hover:border-[#0F2942] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {showForm ? 'Cancel' : 'Share Your Review'}
            </button>
          </div>
        </div>

        {/* Review Submission Form */}
        {showForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-7"
          >
            <h3 className="font-display text-xl font-bold text-[#0F2942] mb-4">
              Submit Parent or Student Review
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F2942] mb-1">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Mrs. Mariam Khalid"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F2942]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F2942] mb-1">
                  Role &amp; City / Country
                </label>
                <input
                  type="text"
                  value={roleAndLocation}
                  onChange={(e) => setRoleAndLocation(e.target.value)}
                  placeholder="e.g. Parent · Lahore"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F2942]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F2942] mb-1">
                  Department
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as 'quran' | 'literature')}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#0F2942]"
                >
                  <option value="quran">Quran &amp; Islamic Studies</option>
                  <option value="literature">Primary English &amp; Urdu</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F2942] mb-1">
                  Course / Grade Enrolled
                </label>
                <input
                  type="text"
                  value={courseName}
                  onChange={(e) => setCourseName(e.target.value)}
                  placeholder="e.g. 6-Month Tajweed or Primary Urdu"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F2942]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#0F2942] mb-1">
                  Key Outcome Achieved
                </label>
                <input
                  type="text"
                  value={outcomeSummary}
                  onChange={(e) => setOutcomeSummary(e.target.value)}
                  placeholder="e.g. Improved recitation fluency in 3 months"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F2942]"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#0F2942] mb-1">
                Your Experience
              </label>
              <textarea
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Describe teaching quality, reading progress, or flexible timings..."
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#0F2942]"
              />
            </div>

            {formError && <p className="text-xs font-medium text-red-700 mb-3">{formError}</p>}

            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173B5E] rounded-lg transition-colors cursor-pointer"
            >
              Publish Review
            </button>
          </form>
        )}

        {/* Real Image-Based Review Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Real Editorial Photo Frame */}
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200 relative">
                  <ResilientImage
                    src={review.photo}
                    alt={review.photoAlt}
                    fallbackTitle={review.reviewerName}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/45 to-transparent px-5 pt-10 pb-3.5 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">
                        {review.reviewerName}
                      </p>
                      <p className="text-xs text-slate-200 mt-0.5">{review.roleAndLocation}</p>
                    </div>
                    <div
                      className="flex items-center gap-1 text-amber-300 shrink-0"
                      aria-label={`Rated ${review.rating} out of 5`}
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-300" />
                      <span className="text-xs font-semibold text-white tabular-nums">
                        {review.rating.toFixed(1)} / 5.0
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {/* Unboxed Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 mb-2.5">
                    <span className="font-semibold text-[#B45309]">
                      {review.category === 'quran'
                        ? 'Quran & Islamic Studies'
                        : 'English & Urdu (Grades 1–5)'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{review.dateLabel}</span>
                  </div>

                  <h3 className="text-sm font-bold text-[#0F2942] mb-2">
                    {review.outcomeSummary}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
                <p className="text-xs font-medium text-slate-700">{review.courseName}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
