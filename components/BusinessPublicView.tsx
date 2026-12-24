'use client';

import React, { useState } from 'react';
import { Copy, Check, ArrowRight, ArrowLeft, ExternalLink, Globe } from 'lucide-react';
import { BusinessRecord } from '@/lib/db';
import { getTheme } from '@/lib/themes';
import {
  GoogleLogo,
  SocialPlatformLogo,
  SOCIAL_PLATFORM_LABELS,
} from './BrandLogos';

export function BusinessPublicView({ business }: { business: BusinessRecord }) {
  const theme = getTheme(business.theme);
  const customHex = business.theme?.startsWith('#') ? business.theme : null;
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const recommendations = Array.isArray(business.recommendations)
    ? business.recommendations
    : [];
  const socialLinks = Array.isArray(business.social_links)
    ? business.social_links
    : [];

  const handleGoogleReviewClick = () => {
    if (!business.google_review_url) return;
    if (recommendations.length > 0) {
      setShowRecommendations(true);
    } else {
      window.location.href = business.google_review_url;
    }
  };

  const handleCopyRecommendation = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleNextToReview = () => {
    if (business.google_review_url) {
      window.location.href = business.google_review_url;
    }
  };

  return (
    <div
      className={`min-h-screen ${theme.pageBg} flex items-center justify-center p-4 sm:p-6 transition-colors duration-300`}
      style={
        customHex
          ? { background: `linear-gradient(135deg, ${customHex}18 0%, ${customHex}35 100%)` }
          : undefined
      }
    >
      <div
        className={`w-full max-w-md ${theme.cardBg} border ${theme.cardBorder} rounded-3xl shadow-xl p-6 sm:p-8 animate-fade-in-up`}
      >
        {/* Header */}
        <div className="text-center mb-7">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${theme.pillBg} ${theme.pillText} mb-3`}
          >
            Welcome
          </span>
          <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight ${theme.textPrimary}`}>
            {business.name}
          </h1>
          <p className={`mt-1.5 text-sm ${theme.textSecondary}`}>
            {showRecommendations
              ? 'Copy a review suggestion below, then tap Next'
              : 'Connect with us or share your feedback'}
          </p>
        </div>

        {!showRecommendations ? (
          <div className="space-y-3.5 animate-scale-in">
            {business.include_google_review && business.google_review_url && (
              <button
                type="button"
                onClick={handleGoogleReviewClick}
                style={customHex ? { backgroundColor: customHex } : undefined}
                className={`w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl ${theme.accentBg} ${theme.accentHover} ${theme.accentText} font-semibold text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer`}
              >
                <span className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs">
                    <GoogleLogo className="w-5 h-5" />
                  </span>
                  <span>Give Google Review</span>
                </span>
                <ArrowRight className="w-4 h-4 opacity-80" />
              </button>
            )}

            {business.include_social &&
              socialLinks.map((link, idx) => (
                <a
                  key={`${link.platform}-${idx}`}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white border border-slate-200/90 text-slate-800 hover:bg-slate-50 font-semibold text-sm shadow-xs transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span className="flex items-center gap-3">
                    <SocialPlatformLogo platform={link.platform} className="w-6 h-6 shrink-0" />
                    <span>Follow us on {SOCIAL_PLATFORM_LABELS[link.platform]}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-slate-400" />
                </a>
              ))}

            {business.website_url && (
              <a
                href={business.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white border border-slate-200/90 text-slate-800 hover:bg-slate-50 font-semibold text-sm shadow-xs transition-all duration-200 hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                    <Globe className="w-4 h-4 text-slate-700" />
                  </span>
                  <span>Visit Our Website</span>
                </span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-4 animate-scale-in">
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-2.5"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">{rec}</p>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopyRecommendation(rec, index)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowRecommendations(false)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back
              </button>
              <button
                type="button"
                onClick={handleNextToReview}
                style={customHex ? { backgroundColor: customHex } : undefined}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl ${theme.accentBg} ${theme.accentHover} ${theme.accentText} text-sm font-semibold shadow-sm transition-all cursor-pointer`}
              >
                Next
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
