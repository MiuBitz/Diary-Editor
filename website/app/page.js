import React from 'react';
import Hero from '../components/Hero';
import { siteConfig } from '../config/site';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faPenNib,
  faTags,
  faBookOpen,
  faCloudArrowUp,
  faLayerGroup,
  faFileImport,
  faCropSimple,
  faFloppyDisk,
  faShieldHalved,
  faFileExport,
  faFolderOpen,
  faCheck,
  faCookieBite,
  faHardDrive,
  faWrench,
  faPalette,
} from '@fortawesome/free-solid-svg-icons';

const accent = '#c4714a';

const eyebrowStyle = {
  fontSize: '13px',
  fontWeight: '600',
  color: accent,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};
const bodyStyle = { fontSize: '16px', color: '#555', lineHeight: '1.8', marginBottom: '1.25rem', fontWeight: '300' };
const cardTextStyle = { fontSize: '15px', color: '#666', lineHeight: '1.7', fontWeight: '300' };
const smallTextStyle = { fontSize: '14px', color: '#666', lineHeight: '1.65', fontWeight: '300' };

function Icon({ icon, size = 20 }) {
  return (
    <div style={{ color: accent, marginBottom: '0.75rem' }}>
      <FontAwesomeIcon icon={icon} style={{ width: `${size}px`, height: `${size}px` }} />
    </div>
  );
}

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
      <span style={eyebrowStyle}>{eyebrow}</span>
      <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>{title}</h2>
      {intro && <p style={{ fontSize: '16px', color: '#666', fontWeight: '300' }}>{intro}</p>}
    </div>
  );
}

const steps = [
  {
    icon: faPenNib,
    title: '1. Draw or import',
    text: 'Sketch on a square 969 × 969 canvas, or bring in a photo or screenshot as a layer. Drag files straight onto the workspace.',
  },
  {
    icon: faTags,
    title: '2. Add the details',
    text: 'Set the date, pick tags or type new ones, and add optional notes and links in the journal panel on the right.',
  },
  {
    icon: faBookOpen,
    title: '3. Add to diary',
    text: 'One click flattens your drawing to WebP, files it under img/YYYY/MM, and adds the entry to your diary’s entries.js.',
  },
  {
    icon: faCloudArrowUp,
    title: '4. Look back or publish',
    text: 'Open your diary in the browser with Show diary, or open the folder in VS Code and push it to GitHub as usual.',
  },
];

const features = [
  {
    icon: faPenNib,
    title: 'A real drawing workspace',
    text: 'Built on the Klecks engine: pen and eraser, stabilizer, optional pen pressure, pan and zoom, undo and redo.',
  },
  {
    icon: faLayerGroup,
    title: 'Layers',
    text: 'Add, rename, duplicate, reorder, hide, and merge layers, with opacity and blend modes.',
  },
  {
    icon: faFileImport,
    title: 'Smart image import',
    text: 'Import images as layers, crop them first, and let date-style filenames (YYYY_MM_DD…) fill in the entry date.',
  },
  {
    icon: faCropSimple,
    title: 'Crop and transform',
    text: 'Crop or extend the page, then flip, rotate, resize, or reshape layers with perspective and free transform.',
  },
  {
    icon: faFloppyDisk,
    title: 'Drafts that survive',
    text: 'Your work autosaves as you go, layers and all. Next time, choose Load last edited or start a fresh page.',
  },
  {
    icon: faShieldHalved,
    title: 'Careful with your diary',
    text: 'Saves use a lock, safe file replacement, and a check for outside changes, so your existing entries stay intact.',
  },
  {
    icon: faFileExport,
    title: 'Export as PNG',
    text: 'Save just the visible drawing as a PNG through the normal Windows save dialog.',
  },
  {
    icon: faFolderOpen,
    title: 'Diary shortcuts',
    text: 'Show diary opens it in your browser. Open diary in VS Code gets you ready to edit or publish.',
  },
  {
    icon: faHardDrive,
    title: 'Runs offline',
    text: 'A single Windows program. No browser tab, local server, or account, and nothing is uploaded anywhere.',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* About */}
      <section id="about" className="landing-section">
        <div className="container">
          <div className="grid-2col" style={{ alignItems: 'center' }}>
            <div>
              <span style={eyebrowStyle}>What it is</span>
              <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
                The editor behind a visual diary
              </h2>
              <p style={bodyStyle}>
                A visual diary is a timeline of square images with short notes, tags, and links. Making each entry by hand
                meant drawing in one app, exporting, renaming files, and editing the diary’s data by hand.
              </p>
              <p style={bodyStyle}>
                Journal Editor puts it all in one window: drawing tools on the left, the canvas in the middle, and the
                journal details on the right. When the page is done, <strong>Add to diary</strong> saves it in the right
                place, in the right format.
              </p>
            </div>
            <div className="landing-card" style={{ background: '#f8f8f5', borderColor: '#e2e1db', padding: '2.5rem' }}>
              <h3 className="heading-md" style={{ marginBottom: '1rem' }}>Every entry gets</h3>
              <ul className="feature-list" style={{ marginTop: 0 }}>
                {['A square drawing, saved as WebP', 'A date', 'Tags you can filter by later', 'Optional notes', 'Optional links'].map((item) => (
                  <li key={item} className="feature-list-item">
                    <FontAwesomeIcon icon={faCheck} style={{ color: accent, width: '14px', height: '14px' }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="landing-section">
        <div className="container">
          <SectionHeading eyebrow="Workflow" title="How It Works" intro="From blank page to diary entry in four steps." />
          <div className="grid-2col">
            {steps.map((step) => (
              <div key={step.title} className="landing-card">
                <Icon icon={step.icon} size={22} />
                <h3 className="heading-md">{step.title}</h3>
                <p style={cardTextStyle}>{step.text}</p>
              </div>
            ))}
          </div>

          <div className="callout-box" style={{ marginTop: '3rem' }}>
            <h3 className="heading-md" style={{ marginBottom: '0.5rem' }}>Keep editing or start fresh</h3>
            <p style={{ ...cardTextStyle, color: '#555', marginBottom: 0 }}>
              After saving, choose <strong>Start new</strong> for a blank page dated today, or <strong>Keep editing</strong> to
              keep your layers and details and add another entry from the same drawing.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="landing-section">
        <div className="container">
          <SectionHeading eyebrow="Everything in one window" title="Features" />
          <div className="grid-3col">
            {features.map((feature) => (
              <div key={feature.title} className="landing-card">
                <Icon icon={feature.icon} />
                <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>{feature.title}</h3>
                <p style={smallTextStyle}>{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your diary */}
      <section id="your-diary" className="landing-section">
        <div className="container">
          <div className="grid-2col" style={{ alignItems: 'flex-start' }}>
            <div>
              <span style={eyebrowStyle}>Own your data</span>
              <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
                Your diary stays plain files
              </h2>
              <p style={bodyStyle}>
                Your diary is a static website in a folder you choose. Entries are ordinary WebP images in dated folders,
                and their details live in a readable <code>entries.js</code> file.
              </p>
              <p style={bodyStyle}>
                Keep it private on your computer, or host it for free on GitHub Pages. Journal Editor never uploads
                anything. You publish when you want to.
              </p>
              <div className="landing-card" style={{ background: '#fcfbfa', padding: '1.5rem 1.75rem' }}>
                <pre style={{ margin: 0, fontSize: '13px', lineHeight: '1.7', color: '#444', overflowX: 'auto' }}>
{`your-diary/
├── index.html
├── entries.js        ← new entries added here
└── img/
    └── 2026/
        └── 12/
            └── 2026_12_16_1.webp  ← your drawing`}
                </pre>
              </div>
            </div>

            <div className="landing-card" style={{ background: '#f8f8f5', borderColor: '#e2e1db', padding: '2.5rem' }}>
              <Icon icon={faCookieBite} size={28} />
              <h3 className="heading-md" style={{ marginBottom: '0.75rem' }}>Made for Cookie Jar Diaries</h3>
              <p style={{ ...cardTextStyle, marginBottom: '1.25rem' }}>
                Journal Editor grew out of Cookie Jar Diaries, a visual diary inspired by David Goggins’ Cookie Jar: a
                collection of moments that remind you how far you’ve come. The editor makes adding to that jar quick enough
                to do every day.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                <a href={siteConfig.cookieJarUrl} target="_blank" rel="noreferrer" style={{ color: accent, fontSize: '14px', fontWeight: '500' }}>
                  About Cookie Jar Diaries ↗
                </a>
                <a href={siteConfig.author.diaryUrl} target="_blank" rel="noreferrer" style={{ color: accent, fontSize: '14px', fontWeight: '500' }}>
                  See a live diary made with it ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get started */}
      <section id="get-started" className="landing-section">
        <div className="container">
          <SectionHeading eyebrow="Get started" title="Try Journal Editor" />
          <div className="grid-2col">
            <div className="landing-card">
              <Icon icon={faFolderOpen} size={22} />
              <h3 className="heading-md">Use it</h3>
              <ul className="feature-list">
                {[
                  'Windows 10 or 11 with Microsoft Edge WebView2 (already on most PCs).',
                  'Run JournalEditor.exe. It opens maximized and ready to draw.',
                  'Point it at your diary: Journal → Diary folder → Change folder. It remembers your choice.',
                ].map((item) => (
                  <li key={item} className="feature-list-item" style={{ alignItems: 'flex-start' }}>
                    <FontAwesomeIcon icon={faCheck} style={{ color: accent, width: '14px', height: '14px', marginTop: '5px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="landing-card">
              <Icon icon={faWrench} size={22} />
              <h3 className="heading-md">Build it from source</h3>
              <ul className="feature-list">
                {[
                  'Needs Node.js and npm, Rust, Microsoft C++ Build Tools, and WebView2.',
                  'Run build_windows.bat to build the interface and the release program.',
                  'Built with Tauri 2 and Rust, with a modified Klecks drawing engine.',
                ].map((item) => (
                  <li key={item} className="feature-list-item" style={{ alignItems: 'flex-start' }}>
                    <FontAwesomeIcon icon={faCheck} style={{ color: accent, width: '14px', height: '14px', marginTop: '5px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Credits */}
      <section id="credits" className="landing-section" style={{ background: '#f8f8f5' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px' }}>
          <div style={{ color: accent, marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
            <FontAwesomeIcon icon={faPalette} style={{ width: '26px', height: '26px' }} />
          </div>
          <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
            Open source, with thanks to Klecks
          </h2>
          <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.7', marginBottom: '1.75rem', fontWeight: '300' }}>
            The drawing workspace is a modified copy of{' '}
            <a href={siteConfig.klecksUrl} target="_blank" rel="noreferrer" style={{ color: accent }}>Klecks</a>{' '}
            (MIT license © bitbof), the open-source engine behind Kleki. Journal Editor is a separate project and is not
            Kleki.
          </p>
          <a
            href={siteConfig.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-cta btn-cta-dark"
            style={{ padding: '14px 32px', fontSize: '16px' }}
          >
            View the source on GitHub ↗
          </a>
        </div>
      </section>
    </>
  );
}
