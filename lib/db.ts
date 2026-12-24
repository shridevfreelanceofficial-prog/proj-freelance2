import { neon } from '@neondatabase/serverless';

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'youtube';
  url: string;
}

export interface BusinessRecord {
  id: string;
  slug: string;
  name: string;
  include_google_review: boolean;
  google_review_url: string | null;
  recommendations: string[];
  include_social: boolean;
  social_links: SocialLink[];
  theme: string;
  website_url: string | null;
  is_permanent: boolean;
  expires_at: string | null;
  created_at: string;
}

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL is not set in .env');
  }
  return neon(url);
}

let tableInitialized = false;

export async function ensureTable() {
  if (tableInitialized) return;
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS businesses (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      include_google_review BOOLEAN NOT NULL DEFAULT true,
      google_review_url TEXT,
      recommendations JSONB NOT NULL DEFAULT '[]'::jsonb,
      include_social BOOLEAN NOT NULL DEFAULT true,
      social_links JSONB NOT NULL DEFAULT '[]'::jsonb,
      theme TEXT NOT NULL DEFAULT 'ocean',
      website_url TEXT,
      is_permanent BOOLEAN NOT NULL DEFAULT true,
      expires_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  await sql`
    ALTER TABLE businesses
    ADD COLUMN IF NOT EXISTS is_permanent BOOLEAN NOT NULL DEFAULT true
  `;
  await sql`
    ALTER TABLE businesses
    ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ
  `;
  await sql`
    ALTER TABLE businesses
    ADD COLUMN IF NOT EXISTS website_url TEXT
  `;
  tableInitialized = true;
}

export async function createBusiness(data: {
  slug: string;
  name: string;
  include_google_review: boolean;
  google_review_url: string | null;
  recommendations: string[];
  include_social: boolean;
  social_links: SocialLink[];
  theme: string;
  website_url: string | null;
  is_permanent: boolean;
  expires_at: string | null;
}): Promise<BusinessRecord> {
  await ensureTable();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO businesses (
      slug,
      name,
      include_google_review,
      google_review_url,
      recommendations,
      include_social,
      social_links,
      theme,
      website_url,
      is_permanent,
      expires_at
    ) VALUES (
      ${data.slug},
      ${data.name},
      ${data.include_google_review},
      ${data.google_review_url},
      ${JSON.stringify(data.recommendations)}::jsonb,
      ${data.include_social},
      ${JSON.stringify(data.social_links)}::jsonb,
      ${data.theme},
      ${data.website_url},
      ${data.is_permanent},
      ${data.expires_at}
    )
    RETURNING *
  `;
  return rows[0] as BusinessRecord;
}

export async function getBusinessBySlug(slug: string): Promise<BusinessRecord | null> {
  await ensureTable();
  const sql = getSql();
  const rows = await sql`
    SELECT * FROM businesses WHERE slug = ${slug} LIMIT 1
  `;
  if (rows.length === 0) return null;
  return rows[0] as BusinessRecord;
}

export async function listPermanentBusinesses(): Promise<BusinessRecord[]> {
  await ensureTable();
  const sql = getSql();
  const rows = await sql`
    SELECT * FROM businesses
    WHERE is_permanent = true
    ORDER BY created_at DESC
  `;
  return rows as BusinessRecord[];
}

export async function updateBusiness(
  id: string,
  data: {
    name: string;
    include_google_review: boolean;
    google_review_url: string | null;
    recommendations: string[];
    include_social: boolean;
    social_links: SocialLink[];
    theme: string;
    website_url: string | null;
  }
): Promise<BusinessRecord | null> {
  await ensureTable();
  const sql = getSql();
  const rows = await sql`
    UPDATE businesses
    SET
      name = ${data.name},
      include_google_review = ${data.include_google_review},
      google_review_url = ${data.google_review_url},
      recommendations = ${JSON.stringify(data.recommendations)}::jsonb,
      include_social = ${data.include_social},
      social_links = ${JSON.stringify(data.social_links)}::jsonb,
      theme = ${data.theme},
      website_url = ${data.website_url}
    WHERE id = ${id}
    RETURNING *
  `;
  if (rows.length === 0) return null;
  return rows[0] as BusinessRecord;
}

export async function deleteBusiness(id: string): Promise<boolean> {
  await ensureTable();
  const sql = getSql();
  const rows = await sql`
    DELETE FROM businesses WHERE id = ${id} RETURNING id
  `;
  return rows.length > 0;
}
