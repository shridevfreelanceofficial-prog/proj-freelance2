import { NextRequest, NextResponse } from 'next/server';
import { deleteBusiness, updateBusiness, SocialLink } from '@/lib/db';
import { ACCESS_COOKIE_NAME, isValidAccessToken } from '@/lib/auth';

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isValidAccessToken(req.cookies.get(ACCESS_COOKIE_NAME)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = await params;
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

    const updated = await updateBusiness(id, {
      name,
      include_google_review: includeGoogleReview,
      google_review_url: includeGoogleReview ? googleReviewUrl : null,
      recommendations: includeGoogleReview ? recommendations : [],
      include_social: includeSocial,
      social_links: includeSocial ? socialLinks : [],
      theme,
      website_url: websiteUrl,
    });

    if (!updated) {
      return NextResponse.json({ error: 'Business not found.' }, { status: 404 });
    }

    return NextResponse.json({ business: updated });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to update business.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!isValidAccessToken(req.cookies.get(ACCESS_COOKIE_NAME)?.value)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = await params;
    const deleted = await deleteBusiness(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Business not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to delete business.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
