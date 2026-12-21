import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import type { Metadata, Viewport } from 'next';
import './reference.css';

const siteUrl = 'https://rmkasendwa.com';
const description =
  'Ronald M. Kasendwa is a senior full-stack and product engineer based in Kampala, Uganda. Explore his experience in software products, applied AI, LLM integration and intelligent automation.';

export async function generateMetadata(): Promise<Metadata> {
  const title =
    'Ronald M. Kasendwa | ' + translator((await requestLanguage()).initialLocale)('hero.role');
  return {
    icons: {
      icon: { url: '/api/profile-icon', type: 'image/svg+xml' },
      apple: 'https://avatars.githubusercontent.com/u/11789085?v=4&s=180',
    },
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: [
      'Ronald M. Kasendwa',
      'Senior Software Engineer',
      'Full-Stack Engineer',
      'Product Engineer',
      'React',
      'TypeScript',
      'Node.js',
      'AWS',
      'Applied AI Engineering',
      'LLM Integration',
      'Retrieval-Augmented Generation',
      'AI Agents',
      'Intelligent Automation',
    ],
    alternates: { canonical: '/' },
    openGraph: {
      type: 'profile',
      url: siteUrl,
      title,
      description,
      firstName: 'Ronald',
      lastName: 'Kasendwa',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
export const viewport: Viewport = { themeColor: '#080b16' };
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={(await requestLanguage()).initialLocale} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
