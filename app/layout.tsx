import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Review & Social Link Builder',
  description: 'Create branded Google Review & Social Media link pages for your business.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
