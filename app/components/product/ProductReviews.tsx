"use client";

import { useState } from "react";
import { Star, ThumbsUp, Shield, ChevronDown } from "lucide-react";
import { getReviewsByProduct, getAverageRating, getRatingDistribution, type Review } from "../../lib/mock-reviews";

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={i <= rating ? "text-[#B8963E] fill-[#B8963E]" : "text-[#D4C5B0]/15"}
          style={{ width: size, height: size }}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export function ProductReviews({ productSlug }: { productSlug: string }) {
  const allReviews = getReviewsByProduct(productSlug);
  const avgRating = getAverageRating(productSlug);
  const distribution = getRatingDistribution(productSlug);
  const [showAll, setShowAll] = useState(false);
  const [helpfulClicked, setHelpfulClicked] = useState<Set<string>>(new Set());

  const displayedReviews = showAll ? allReviews : allReviews.slice(0, 3);
  const maxDist = Math.max(...Object.values(distribution), 1);

  function toggleHelpful(reviewId: string) {
    setHelpfulClicked((prev) => {
      const next = new Set(prev);
      if (next.has(reviewId)) next.delete(reviewId);
      else next.add(reviewId);
      return next;
    });
  }

  if (allReviews.length === 0) {
    return (
      <div className="text-center py-12">
        <Star className="h-8 w-8 text-[#D4C5B0]/10 mx-auto mb-3" strokeWidth={1} />
        <p className="text-sm text-[#D4C5B0]/30">Brak recenzji — bądź pierwszy!</p>
      </div>
    );
  }

  return (
    <div>
      {/* Summary */}
      <div className="flex flex-col sm:flex-row gap-8 mb-8 pb-8 border-b border-[#D4C5B0]/8">
        {/* Average */}
        <div className="text-center sm:text-left shrink-0">
          <p
            className="text-5xl font-light text-[#D4C5B0] mb-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {avgRating.toFixed(1)}
          </p>
          <Stars rating={Math.round(avgRating)} size={16} />
          <p className="text-[10px] text-[#D4C5B0]/30 mt-1">
            {allReviews.length} {allReviews.length === 1 ? "opinia" : allReviews.length < 5 ? "opinie" : "opinii"}
          </p>
        </div>

        {/* Distribution bars */}
        <div className="flex-1 space-y-1.5">
          {[5, 4, 3, 2, 1].map((rating) => (
            <div key={rating} className="flex items-center gap-2">
              <span className="text-[11px] text-[#D4C5B0]/40 w-3 text-right">{rating}</span>
              <Star className="h-3 w-3 text-[#B8963E]/40" strokeWidth={1.5} />
              <div className="flex-1 h-2 bg-[#D4C5B0]/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#B8963E] rounded-full transition-all duration-500"
                  style={{ width: `${(distribution[rating] / maxDist) * 100}%` }}
                />
              </div>
              <span className="text-[10px] text-[#D4C5B0]/20 w-4">{distribution[rating]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Review list */}
      <div className="space-y-6">
        {displayedReviews.map((review) => (
          <div key={review.id} className="pb-6 border-b border-[#D4C5B0]/5 last:border-0">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-full bg-[#B8963E]/15 flex items-center justify-center text-[10px] font-bold text-[#B8963E] shrink-0">
                {review.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm text-[#D4C5B0] font-medium">{review.author}</span>
                  {review.verified && (
                    <span className="inline-flex items-center gap-0.5 text-[9px] text-green-400/70 uppercase tracking-wider">
                      <Shield className="h-3 w-3" strokeWidth={1.5} />
                      Zweryfikowany
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Stars rating={review.rating} size={12} />
                  <span className="text-[10px] text-[#D4C5B0]/20">{review.date}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-[#D4C5B0]/60 font-light leading-relaxed ml-12">
              {review.text}
            </p>
            <div className="ml-12 mt-3">
              <button
                onClick={() => toggleHelpful(review.id)}
                className={`inline-flex items-center gap-1.5 text-[10px] transition-colors cursor-pointer ${
                  helpfulClicked.has(review.id)
                    ? "text-[#B8963E]"
                    : "text-[#D4C5B0]/20 hover:text-[#D4C5B0]/50"
                }`}
              >
                <ThumbsUp className="h-3 w-3" strokeWidth={1.5} />
                Pomocne ({review.helpful + (helpfulClicked.has(review.id) ? 1 : 0)})
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Show more */}
      {allReviews.length > 3 && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="flex items-center gap-1 mx-auto mt-6 text-[10px] uppercase tracking-wider text-[#B8963E] hover:text-[#c9a84c] transition-colors cursor-pointer"
          style={{ fontFamily: "'Cormorant SC', serif" }}
        >
          Pokaż wszystkie ({allReviews.length})
          <ChevronDown className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}

export function ProductRatingBadge({ productSlug }: { productSlug: string }) {
  const avgRating = getAverageRating(productSlug);
  const reviews = getReviewsByProduct(productSlug);
  if (reviews.length === 0) return null;

  return (
    <div className="flex items-center gap-1.5">
      <Stars rating={Math.round(avgRating)} size={12} />
      <span className="text-[11px] text-[#D4C5B0]/40">
        {avgRating.toFixed(1)} ({reviews.length})
      </span>
    </div>
  );
}
