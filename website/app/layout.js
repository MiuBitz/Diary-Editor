import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

// Prevent FontAwesome from dynamically adding its CSS since it's imported above
config.autoAddCss = false;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const siteUrl = 'https://miubitz.github.io/Diary-Editor/';
const description =
  'Journal Editor is a free, open-source Windows app for making visual diary entries. Draw or import an image, add a date, tags, notes, and links, then save it straight into your diary.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Journal Editor - Draw it, tag it, add it to your diary',
    template: '%s | Journal Editor',
  },
  description,
  keywords: [
    'Journal Editor',
    'Diary Editor',
    'Visual Diary',
    'Visual Journaling',
    'Cookie Jar Diaries',
    'Drawing Journal',
    'Klecks',
    'Windows App',
    'Open Source Journal',
  ],
  authors: [{ name: 'Miu', url: 'https://github.com/MiuBitz' }],
  creator: 'Miu',
  publisher: 'MiuBitz',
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
    title: 'Journal Editor - Draw it, tag it, add it to your diary',
    description,
    url: siteUrl,
    siteName: 'Journal Editor',
    images: [
      {
        url: 'images/workspace.png',
        width: 1440,
        height: 1000,
        alt: 'The Journal Editor workspace',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Journal Editor - Draw it, tag it, add it to your diary',
    description,
    images: ['images/workspace.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

const jsonLdData = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Journal Editor',
  url: siteUrl,
  description,
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'Windows',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: {
    '@type': 'Person',
    name: 'Miu',
    url: 'https://github.com/MiuBitz',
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
