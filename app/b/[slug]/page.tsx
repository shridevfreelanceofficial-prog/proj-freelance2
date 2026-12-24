import { notFound } from 'next/navigation';
import { Clock } from 'lucide-react';
import { getBusinessBySlug } from '@/lib/db';
import { BusinessPublicView } from '@/components/BusinessPublicView';

export const dynamic = 'force-dynamic';

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const business = await getBusinessBySlug(slug);

  if (!business) {
    notFound();
  }

  const isExpired =
    !business.is_permanent &&
    business.expires_at !== null &&
    new Date(business.expires_at).getTime() <= Date.now();

  if (isExpired) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl shadow-sm p-8 text-center animate-fade-in-up">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-4">
            <Clock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-slate-900">Temporary Link Expired</h1>
          <p className="mt-2 text-sm text-slate-600">
            This 30-minute temporary link for <span className="font-semibold">{business.name}</span> has expired.
          </p>
        </div>
      </div>
    );
  }

  return <BusinessPublicView business={business} />;
}
