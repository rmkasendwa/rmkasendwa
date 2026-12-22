import { direction } from '@/i18n/config';
import { requestLanguage } from '@/i18n/server';
import { translator } from '@/i18n/translate';
import type { Metadata, Viewport } from 'next';
import './reference.css';

const siteUrl = 'https://rmkasendwa.com';

export async function generateMetadata(): Promise<Metadata> {
  const t = translator((await requestLanguage()).initialLocale);
  const description = t('hero.description');
  const title = 'Ronald M. Kasendwa | ' + t('hero.role');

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
  const { initialLocale } = await requestLanguage();

  return (
    <html lang={initialLocale} dir={direction(initialLocale)} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
