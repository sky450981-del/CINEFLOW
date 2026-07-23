import React, { useState } from 'react';
import { Star, MessageSquare, Send, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useMovie } from '../context/MovieContext';

export const ReviewSection = ({ movieId }) => {
  const { user, openAuthModal } = useAuth();
  const { getMovieReviews, addReview } = useMovie();

  const reviews = getMovieReviews(movieId);

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      openAuthModal('login');
      return;
    }

    if (!comment.trim()) {
      setErrorMsg('Please enter a review message.');
      return;
    }

    setErrorMsg('');
    addReview(movieId, {
      rating,
      comment: comment.trim(),
      userName: user.name,
      userAvatar: user.avatar
    });

    setComment('');
    setRating(5);
  };

  // Calculate average rating
  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="space-y-6 pt-6 border-t border-white/10">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <MessageSquare size={20} className="text-red-500" />
            <span>Community Reviews</span>
          </h3>
          <span className="bg-red-500/20 text-red-400 text-xs font-bold px-2.5 py-1 rounded-full border border-red-500/30">
            {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl text-sm font-bold">
          <Star size={16} className="fill-amber-400" />
          <span>{avgRating} Avg Score</span>
        </div>
      </div>

      {/* Review Submission Form */}
      <form onSubmit={handleSubmit} className="p-4 sm:p-5 rounded-2xl bg-[#131522] border border-white/10 space-y-4 shadow-xl">
        <h4 className="text-sm font-semibold text-gray-200">Leave Your Rating & Feedback</h4>

        {/* 5-Star Rating Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400 mr-2">Your Rating:</span>
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="p-1 transition-transform hover:scale-125 focus:outline-none"
            >
              <Star
                size={22}
                className={`transition-colors ${
                  star <= (hoverRating || rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-gray-600'
                }`}
              />
            </button>
          ))}
          <span className="text-xs font-bold text-amber-400 ml-2">
            {(hoverRating || rating)} / 5 Stars
          </span>
        </div>

        {/* Text Input */}
        <div className="relative">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={user ? "Write your thoughts about this movie..." : "Sign in to post a review..."}
            rows={3}
            className="w-full bg-[#0a0b12] border border-white/10 rounded-xl p-3.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all resize-none"
          />
        </div>

        {errorMsg && (
          <p className="text-xs text-red-400 font-medium">{errorMsg}</p>
        )}

        <div className="flex justify-between items-center pt-1">
          {user ? (
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <img src={user.avatar} alt={user.name} className="w-5 h-5 rounded-full object-cover" />
              <span>Posting as <strong className="text-gray-200">{user.name}</strong></span>
            </div>
          ) : (
            <span className="text-xs text-gray-400">You must be signed in to submit reviews</span>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-xs shadow-lg shadow-red-600/30 transition-all duration-200 active:scale-95"
          >
            <Send size={14} />
            <span>Submit Review</span>
          </button>
        </div>
      </form>

      {/* Review Comments Feed */}
      <div className="space-y-4 pt-2">
        {reviews.length === 0 ? (
          <div className="text-center py-8 bg-[#10121c] rounded-2xl border border-white/5 text-gray-400 text-sm">
            No reviews yet. Be the first to rate and review this movie!
          </div>
        ) : (
          reviews.map((rev) => (
            <div
              key={rev.id}
              className="p-4 rounded-2xl bg-[#10121c] border border-white/5 space-y-2 hover:border-white/10 transition-colors"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.userAvatar}
                    alt={rev.userName}
                    className="w-9 h-9 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-gray-200">{rev.userName}</h5>
                    <span className="text-[11px] text-gray-400">{rev.date}</span>
                  </div>
                </div>

                {/* Stars display */}
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={12}
                      className={s <= rev.rating ? "fill-amber-400 text-amber-400" : "text-gray-700"}
                    />
                  ))}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed pl-12">
                {rev.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
