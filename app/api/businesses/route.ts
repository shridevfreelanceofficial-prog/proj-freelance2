import { NextRequest, NextResponse } from 'next/server';
import { createBusiness, listPermanentBusinesses, SocialLink } from '@/lib/db';
import { ACCESS_COOKIE_NAME, isValidAccessToken } from '@/lib/auth';

function slugify(name: string): string {
  const base =
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'business';
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base}-${suffix}`;
}

export async function GET(req: NextRequest) {
  if (!isValidAccessToken(req.cookies.get(ACCESS_COOKIE_NAME)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const businesses = await listPermanentBusinesses();
    return NextResponse.json({ businesses });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load businesses.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isValidAccessToken(req.cookies.get(ACCESS_COOKIE_NAME)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const includeGoogleReview = Boolean(body.includeGoogleReview);
    const googleReviewUrl =
      typeof body.googleReviewUrl === 'string' ? body.googleReviewUrl.trim() : '';
    const includeSocial = Boolean(body.includeSocial);
    const theme = typeof body.theme === 'string' ? body.theme : 'ocean';
    const websiteUrl =
      typeof body.websiteUrl === 'string' && body.websiteUrl.trim().length > 0
        ? body.websiteUrl.trim()
        : null;
    const linkType = body.linkType === 'temporary' ? 'temporary' : 'permanent';

    if (!name) {
      return NextResponse.json({ error: 'Business name is required.' }, { status: 400 });
    }

    if (!includeGoogleReview && !includeSocial) {
      return NextResponse.json(
        { error: 'Select at least Google Review or Social Media Links.' },
        { status: 400 }
      );
    }

    if (includeGoogleReview && !googleReviewUrl) {
      return NextResponse.json(
        { error: 'Google Review link is required when Google Review is enabled.' },
        { status: 400 }
      );
    }

    const recommendations: string[] = Array.isArray(body.recommendations)
      ? body.recommendations
          .filter((r: unknown): r is string => typeof r === 'string')
          .map((r: string) => r.trim())
          .filter(Boolean)
      : [];

    const socialLinks: SocialLink[] = Array.isArray(body.socialLinks)
      ? body.socialLinks
          .filter(
            (s: unknown): s is SocialLink =>
              typeof s === 'object' &&
              s !== null &&
              ['instagram', 'facebook', 'youtube'].includes((s as SocialLink).platform) &&
              typeof (s as SocialLink).url === 'string' &&
              (s as SocialLink).url.trim().length > 0
          )
          .map((s: SocialLink) => ({
            platform: s.platform,
            url: s.url.trim(),
          }))
      : [];

    if (includeSocial && socialLinks.length === 0) {
      return NextResponse.json(
        { error: 'Add at least one Social Media link when Social Media is enabled.' },
        { status: 400 }
      );
    }

    const isPermanent = linkType === 'permanent';
    const expiresAt = isPermanent
      ? null
      : new Date(Date.now() + 30 * 60 * 1000).toISOString();

    const slug = slugify(name);
    const record = await createBusiness({
      slug,
      name,
      include_google_review: includeGoogleReview,
      google_review_url: includeGoogleReview ? googleReviewUrl : null,
      recommendations: includeGoogleReview ? recommendations : [],
      include_social: includeSocial,
      social_links: includeSocial ? socialLinks : [],
      theme,
      website_url: websiteUrl,
      is_permanent: isPermanent,
      expires_at: expiresAt,
    });

    return NextResponse.json({ slug: record.slug, business: record }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create business link.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
