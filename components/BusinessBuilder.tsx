'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Plus,
  Trash2,
  Sparkles,
  Copy,
  Check,
  ExternalLink,
  Palette,
  MessageSquarePlus,
  Clock,
  Infinity as InfinityIcon,
  Pencil,
  X,
  QrCode,
  Download,
  Globe,
} from 'lucide-react';
import QRCode from 'qrcode';
import { GoogleLogo } from './BrandLogos';
import { SocialPlatformSelect, SocialPlatform } from './SocialPlatformSelect';
import { THEMES } from '@/lib/themes';
import { BusinessRecord } from '@/lib/db';

interface SocialRow {
  platform: SocialPlatform;
  url: string;
}

export function BusinessBuilder() {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [includeGoogleReview, setIncludeGoogleReview] = useState(true);
  const [googleReviewUrl, setGoogleReviewUrl] = useState('');
  const [addRecommendations, setAddRecommendations] = useState(false);
  const [recommendations, setRecommendations] = useState<string[]>(['']);

  const [includeSocial, setIncludeSocial] = useState(true);
  const [socialLinks, setSocialLinks] = useState<SocialRow[]>([
    { platform: 'instagram', url: '' },
  ]);

  const [theme, setTheme] = useState('ocean');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdResult, setCreatedResult] = useState<{
    slug: string;
    isPermanent: boolean;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const [permanentList, setPermanentList] = useState<BusinessRecord[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [qrModal, setQrModal] = useState<{
    name: string;
    slug: string;
    dataUrl: string;
  } | null>(null);

  const fetchPermanentLinks = useCallback(async () => {
    try {
      const res = await fetch('/api/businesses');
      if (res.ok) {
        const data = await res.json();
        setPermanentList(data.businesses ?? []);
      }
    } catch {
      // ignore initial load error if env not set yet
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    fetchPermanentLinks();
  }, [fetchPermanentLinks]);

  const addRecommendationRow = () => {
    setRecommendations((prev) => [...prev, '']);
  };

  const updateRecommendation = (index: number, value: string) => {
    setRecommendations((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const removeRecommendationRow = (index: number) => {
    setRecommendations((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== index) : ['']));
  };

  const addSocialRow = () => {
    setSocialLinks((prev) => [...prev, { platform: 'instagram', url: '' }]);
  };

  const updateSocialRow = (index: number, patch: Partial<SocialRow>) => {
    setSocialLinks((prev) =>
      prev.map((row, i) => (i === index ? { ...row, ...patch } : row))
    );
  };

  const removeSocialRow = (index: number) => {
    setSocialLinks((prev) =>
      prev.length > 1 ? prev.filter((_, i) => i !== index) : prev
    );
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setWebsiteUrl('');
    setIncludeGoogleReview(true);
    setGoogleReviewUrl('');
    setAddRecommendations(false);
    setRecommendations(['']);
    setIncludeSocial(true);
    setSocialLinks([{ platform: 'instagram', url: '' }]);
    setTheme('ocean');
  };

  const submitPayload = async (
    payload: {
      name: string;
      websiteUrl: string;
      includeGoogleReview: boolean;
      googleReviewUrl: string;
      recommendations: string[];
      includeSocial: boolean;
      socialLinks: SocialRow[];
      theme: string;
      linkType?: 'temporary' | 'permanent';
    }
  ) => {
    setSubmitting(true);
    setError(null);
    setCreatedResult(null);

    try {
      if (editingId) {
        const res = await fetch(`/api/businesses/${editingId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Failed to update business link.');
        } else {
          setCreatedResult({ slug: data.business.slug, isPermanent: true });
          resetForm();
          await fetchPermanentLinks();
        }
      } else {
        const res = await fetch('/api/businesses', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || 'Something went wrong.');
        } else {
          setCreatedResult({
            slug: data.slug,
            isPermanent: payload.linkType !== 'temporary',
          });
          if (payload.linkType !== 'temporary') {
            await fetchPermanentLinks();
          }
        }
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGenerate = async (linkType: 'temporary' | 'permanent') => {
    await submitPayload({
      name,
      websiteUrl,
      includeGoogleReview,
      googleReviewUrl,
      recommendations: addRecommendations ? recommendations : [],
      includeSocial,
      socialLinks,
      theme,
      linkType,
    });
  };

  const handleEdit = (biz: BusinessRecord) => {
    setEditingId(biz.id);
    setName(biz.name);
    setWebsiteUrl(biz.website_url ?? '');
    setIncludeGoogleReview(biz.include_google_review);
    setGoogleReviewUrl(biz.google_review_url ?? '');
    const recs = Array.isArray(biz.recommendations) ? biz.recommendations : [];
    setAddRecommendations(recs.length > 0);
    setRecommendations(recs.length > 0 ? recs : ['']);
    setIncludeSocial(biz.include_social);
    const socials = Array.isArray(biz.social_links) ? biz.social_links : [];
    setSocialLinks(
      socials.length > 0 ? socials : [{ platform: 'instagram', url: '' }]
    );
    setTheme(biz.theme || 'ocean');
    setCreatedResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/businesses/${id}`, { method: 'DELETE' });
      if (res.ok) {
        if (editingId === id) resetForm();
        setPermanentList((prev) => prev.filter((item) => item.id !== id));
      }
    } catch {
      // ignore
    }
  };

  const getShareUrl = (slug: string) =>
    typeof window !== 'undefined' ? `${window.location.origin}/b/${slug}` : `/b/${slug}`;

  const copyUrl = async (slug: string, key: string) => {
    await navigator.clipboard.writeText(getShareUrl(slug));
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleOpenQr = async (slug: string, businessName: string) => {
    const url = getShareUrl(slug);
    const dataUrl = await QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    });
    setQrModal({ name: businessName, slug, dataUrl });
  };

  const handleDownloadQr = () => {
    if (!qrModal) return;
    const a = document.createElement('a');
    a.href = qrModal.dataUrl;
    a.download = `${qrModal.slug}-qr.png`;
    a.click();
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
      <div className="text-center mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Business Link Studio
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Create Your Review &amp; Social Link
        </h1>
        <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
          Build a clean, branded page for your customers to leave a Google Review and
          follow your social channels.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleGenerate('permanent');
        }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 sm:p-8 space-y-7 animate-fade-in-up"
      >
        {editingId && (
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
            <span className="font-medium">Editing permanent link</span>
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              Cancel Edit
            </button>
          </div>
        )}

        {/* Business Name */}
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-2">
            Business Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Sunrise Cafe & Bistro"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Website Link (Optional) */}
        <div>
          <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-800 mb-2">
            <Globe className="w-4 h-4 text-slate-500" />
            Website Link <span className="text-xs font-normal text-slate-400">(Optional)</span>
          </label>
          <input
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            placeholder="https://yourbusiness.com"
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
        </div>

        {/* Section Selection: Both or Any One */}
        <div>
          <label className="block text-sm font-semibold text-slate-800 mb-2.5">
            What to Include (select both or any one)
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setIncludeGoogleReview((v) => !v)}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                includeGoogleReview
                  ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <GoogleLogo className="w-6 h-6 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-slate-900">Google Review</div>
                <div className="text-xs text-slate-500">
                  Direct review link + optional recommendations
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setIncludeSocial((v) => !v)}
              className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                includeSocial
                  ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500/20'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-pink-500 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                @
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Social Media Links
                </div>
                <div className="text-xs text-slate-500">
                  Instagram, Facebook, YouTube
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Google Review Section */}
        {includeGoogleReview && (
          <div className="p-5 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-4 animate-scale-in">
            <div className="flex items-center gap-2.5">
              <GoogleLogo className="w-5 h-5" />
              <h2 className="text-sm font-semibold text-slate-900">
                Google Review Details
              </h2>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                Google Review Link
              </label>
              <input
                type="url"
                value={googleReviewUrl}
                onChange={(e) => setGoogleReviewUrl(e.target.value)}
                placeholder="https://g.page/r/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>

            <div className="pt-1">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={addRecommendations}
                  onChange={(e) => setAddRecommendations(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm font-medium text-slate-800 flex items-center gap-1.5">
                  <MessageSquarePlus className="w-4 h-4 text-blue-600" />
                  Add Recommendations (customers can copy &amp; paste)
                </span>
              </label>
            </div>

            {addRecommendations && (
              <div className="space-y-2.5 pt-1 animate-scale-in">
                {recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <textarea
                      rows={2}
                      value={rec}
                      onChange={(e) => updateRecommendation(index, e.target.value)}
                      placeholder={`Recommendation #${index + 1} (e.g., Great service and friendly staff!)`}
                      className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeRecommendationRow(index)}
                      title="Remove recommendation"
                      className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addRecommendationRow}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Another Recommendation
                </button>
              </div>
            )}
          </div>
        )}

        {/* Social Media Links Section */}
        {includeSocial && (
          <div className="p-5 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-4 animate-scale-in">
            <h2 className="text-sm font-semibold text-slate-900">Social Media Links</h2>
            <div className="space-y-3">
              {socialLinks.map((row, index) => (
                <div key={index} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                  <SocialPlatformSelect
                    value={row.platform}
                    onChange={(platform) => updateSocialRow(index, { platform })}
                  />
                  <input
                    type="url"
                    value={row.url}
                    onChange={(e) => updateSocialRow(index, { url: e.target.value })}
                    placeholder={`https://${row.platform}.com/yourbusiness`}
                    className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  />
                  {socialLinks.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSocialRow(index)}
                      title="Remove social link"
                      className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors self-end sm:self-auto"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addSocialRow}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Another Social Link
            </button>
          </div>
        )}

        {/* Theme Picker */}
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-800 mb-3">
            <Palette className="w-4 h-4 text-slate-500" />
            Choose Color Theme
          </label>
          <div className="flex flex-wrap items-center gap-2.5">
            {Object.values(THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTheme(t.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                  theme === t.id
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className="w-3.5 h-3.5 rounded-full border border-white/40 shrink-0"
                  style={{ backgroundColor: t.swatch }}
                />
                {t.name}
              </button>
            ))}

            <label
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                theme.startsWith('#')
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <input
                type="color"
                value={theme.startsWith('#') ? theme : '#3b82f6'}
                onChange={(e) => setTheme(e.target.value)}
                className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent p-0"
              />
              <span>{theme.startsWith('#') ? theme.toUpperCase() : 'Custom Color'}</span>
            </label>
          </div>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {!editingId && (
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleGenerate('temporary')}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 disabled:opacity-60 text-amber-900 font-semibold text-sm transition-all cursor-pointer"
            >
              <Clock className="w-4 h-4 text-amber-600" />
              Generate Temporary Link (30m)
            </button>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
          >
            <InfinityIcon className="w-4 h-4" />
            {submitting
              ? 'Saving...'
              : editingId
              ? 'Save Permanent Link'
              : 'Generate Permanent Link'}
          </button>
        </div>
      </form>

      {/* Created Link Result */}
      {createdResult && (
        <div className="mt-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 shadow-sm animate-fade-in-up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-emerald-900">
                  Your business link is ready!
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                    createdResult.isPermanent
                      ? 'bg-emerald-200/70 text-emerald-900'
                      : 'bg-amber-200/80 text-amber-900'
                  }`}
                >
                  {createdResult.isPermanent ? 'Lifetime Permanent' : 'Expires in 30 mins'}
                </span>
              </div>
              <div className="text-xs text-emerald-700 mt-1 break-all">
                {getShareUrl(createdResult.slug)}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyUrl(createdResult.slug, 'created')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100/50 transition-colors cursor-pointer"
              >
                {copiedKey === 'created' ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedKey === 'created' ? 'Copied' : 'Copy Link'}
              </button>
              {createdResult.isPermanent && (
                <button
                  type="button"
                  onClick={() => handleOpenQr(createdResult.slug, name || 'Business')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100/50 transition-colors cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  QR Code
                </button>
              )}
              <a
                href={`/b/${createdResult.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
              >
                Open Page
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Saved Permanent Links */}
      <div className="mt-10 animate-fade-in-up">
        <h2 className="text-lg font-bold text-slate-900 mb-3">
          Saved Permanent Links
        </h2>
        {loadingList ? (
          <div className="text-sm text-slate-500">Loading saved links...</div>
        ) : permanentList.length === 0 ? (
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 text-center text-sm text-slate-500">
            No permanent links yet. Click &ldquo;Generate Permanent Link&rdquo; above to create one.
          </div>
        ) : (
          <div className="space-y-3">
            {permanentList.map((biz) => (
              <div
                key={biz.id}
                className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900 truncate">
                      {biz.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium capitalize">
                      {biz.theme}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">
                    /b/{biz.slug}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyUrl(biz.slug, biz.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copiedKey === biz.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === biz.id ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`/b/${biz.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-medium transition-colors"
                  >
                    Open
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleOpenQr(biz.slug, biz.name)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    QR
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEdit(biz)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(biz.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-medium transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* QR Code Modal */}
      {qrModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQrModal(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-3xl shadow-xl border border-slate-200 p-6 text-center space-y-4 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 truncate">
                {qrModal.name} — QR Code
              </h3>
              <button
                type="button"
                onClick={() => setQrModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrModal.dataUrl}
                alt={`QR code for ${qrModal.name}`}
                className="w-56 h-56 mx-auto rounded-xl"
              />
            </div>
            <p className="text-xs text-slate-500 break-all">
              {getShareUrl(qrModal.slug)}
            </p>
            <button
              type="button"
              onClick={handleDownloadQr}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download QR Code (PNG)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
