import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

// Prevent FontAwesome from dynamically adding its CSS since it's imported above
config.autoAddCss = false;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const metadata = {
  metadataBase: new URL('https://cookiejardiaries.github.io'),
  title: {
    default: 'Cookie Jar Diaries - A Visual Journal for Personal Growth',
    template: '%s | Cookie Jar Diaries',
  },
  description:
    'Build a visual timeline of your progress using simple images, notes, and links. Inspired by David Goggins Cookie Jar concept for unshakeable self-belief and growth tracking.',
  keywords: [
    'Cookie Jar Diaries',
    'Visual Journaling',
    'David Goggins Cookie Jar',
    'Personal Growth Tracker',
    'Progress Timeline',
    'Self Appreciation Diary',
    'Mental Toughness',
    'Static Visual Diary',
    'Open Source Journal',
  ],
  authors: [{ name: 'Miu', url: 'https://github.com/themiu' }],
  creator: 'Miu',
  publisher: 'Cookie Jar Diaries',
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
      { url: `${basePath}/icon.svg`, type: 'image/svg+xml' },
    ],
    shortcut: `${basePath}/favicon.svg`,
    apple: `${basePath}/favicon.svg`,
  },
  manifest: `${basePath}/manifest.json`,
  openGraph: {
    title: 'Cookie Jar Diaries - A Visual Journal for Personal Growth',
    description:
      'Build a visual timeline of your progress using simple images, notes, and links. Inspired by David Goggins Cookie Jar concept.',
    url: 'https://cookiejardiaries.github.io',
    siteName: 'Cookie Jar Diaries',
    images: [
      {
        url: '/images/hero-cookie-jar.png',
        width: 1200,
        height: 630,
        alt: 'Cookie Jar Diaries Visual Overview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cookie Jar Diaries - A Visual Journal for Personal Growth',
    description:
      'Build a visual timeline of your progress using simple images, notes, and links. Inspired by David Goggins Cookie Jar concept.',
    images: ['/images/hero-cookie-jar.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://cookiejardiaries.github.io/',
  },
};

const jsonLdData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Cookie Jar Diaries',
  url: 'https://cookiejardiaries.github.io/',
  description:
    'A visual diary for collecting your own Cookie Jars and tracking personal growth using square images and short notes.',
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'All',
  author: {
    '@type': 'Person',
    name: 'Miu',
    url: 'https://github.com/themiu',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#fafaf8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
