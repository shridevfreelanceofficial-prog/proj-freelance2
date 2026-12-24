import { cookies } from 'next/headers';
import { BusinessBuilder } from '@/components/BusinessBuilder';
import { AccessGate } from '@/components/AccessGate';
import { ACCESS_COOKIE_NAME, isValidAccessToken } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE_NAME)?.value;

  if (!isValidAccessToken(token)) {
    return <AccessGate />;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/50">
      <BusinessBuilder />
    </main>
  );
}
