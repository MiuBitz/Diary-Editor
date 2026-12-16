import React from 'react';
import Hero from '../components/Hero';
import { siteConfig } from '../config/site';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCookieBite,
  faChartLine,
  faLightbulb,
  faImage,
  faCheck,
  faPalette,
  faImages,
  faTags,
  faMagnifyingGlass,
  faLink,
  faBolt,
  faDatabase,
  faLock,
  faGlobe,
  faPlay,
} from '@fortawesome/free-solid-svg-icons';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Section 1: What is a Cookie Jar? & Video Highlight */}
      <section id="about" className="landing-section">
        <div className="container">
          <div className="grid-2col" style={{ alignItems: 'center', marginBottom: '3.5rem' }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                The Concept
              </span>
              <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
                What is a Cookie Jar?
              </h2>
              <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', marginBottom: '1.25rem', fontWeight: '300' }}>
                David Goggins describes a <strong>Cookie Jar</strong> as a collection of memories that prove you've overcome difficult things before.
              </p>
              <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', marginBottom: '1.25rem', fontWeight: '300' }}>
                When motivation disappears, you don't need someone else to inspire you—you simply open your own Cookie Jar. This project turns that idea into a visual journal.
              </p>
              <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', fontWeight: '300' }}>
                Instead of writing long diary entries, you capture moments as simple square images with short notes. Months later, those moments become concrete evidence of your progress.
              </p>
            </div>
            <div className="landing-card" style={{ background: '#f8f8f5', borderColor: '#e2e1db', textAlign: 'center', padding: '2.5rem' }}>
              <div style={{ color: '#c4714a', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                <FontAwesomeIcon icon={faCookieBite} style={{ width: '32px', height: '32px' }} />
              </div>
              <h3 className="heading-md" style={{ marginBottom: '0.75rem' }}>Evidence of Growth</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', fontWeight: '300' }}>
                "We often forget our progress because we only remember where we are today. Preserve the moments future you will need the most."
              </p>
            </div>
          </div>

          {/* YouTube Video Section: David Goggins Explaining Cookie Jar */}
          <div style={{ marginTop: '2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <FontAwesomeIcon icon={faPlay} style={{ width: '11px', height: '11px' }} />
                <span>Featured Video</span>
              </span>
              <h3 className="heading-md" style={{ marginTop: '0.25rem' }}>
                Watch David Goggins Explain the Cookie Jar Concept
              </h3>
            </div>
            <div
              style={{
                position: 'relative',
                paddingBottom: '56.25%',
                height: 0,
                overflow: 'hidden',
                borderRadius: '12px',
                border: '1px solid #e8e8e5',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
                maxWidth: '900px',
                margin: '0 auto',
              }}
            >
              <iframe
                src="https://www.youtube.com/embed/MobGYXeUlvE"
                title="David Goggins Cookie Jar Concept Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Why use Cookie Jar Diaries? */}
      <section id="why-cookie-jar" className="landing-section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Key Benefits
            </span>
            <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
              Why Use Cookie Jar Diaries?
            </h2>
            <p style={{ fontSize: '16px', color: '#666', fontWeight: '300' }}>
              Four reasons to start documenting your journey visually today.
            </p>
          </div>

          <div className="grid-2col">
            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faChartLine} style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 className="heading-md">Track Your Growth</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', fontWeight: '300' }}>
                Record projects, ideas, habits, sketches, workouts, achievements, or anything meaningful in a clean timeline.
              </p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faCookieBite} style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 className="heading-md">Build Your Own Cookie Jar</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', fontWeight: '300' }}>
                Everyone has days when they feel stuck. Revisit your own journey and remember what you've already accomplished.
              </p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faLightbulb} style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 className="heading-md">Share What You've Learned</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', fontWeight: '300' }}>
                Every entry supports tags like <em>Godot, Blender, Drawing, Fitness, Reading, Life Lessons</em> to easily filter past experiences.
              </p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faImage} style={{ width: '22px', height: '22px' }} />
              </div>
              <h3 className="heading-md">Visual-First Journaling</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', fontWeight: '300' }}>
                Instead of writing pages of text, every entry starts with an image. Sometimes a single picture says more than paragraphs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How It Works */}
      <section id="how-it-works" className="landing-section">
        <div className="container">
          <div className="grid-2col" style={{ alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Simple System
              </span>
              <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
                How It Works
              </h2>
              <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.7', marginBottom: '1.5rem', fontWeight: '300' }}>
                Each diary entry is straightforward and lightweight:
              </p>
              <ul className="feature-list">
                <li className="feature-list-item">
                  <FontAwesomeIcon icon={faCheck} style={{ color: '#c4714a', width: '14px', height: '14px' }} />
                  <span>Square Image</span>
                </li>
                <li className="feature-list-item">
                  <FontAwesomeIcon icon={faCheck} style={{ color: '#c4714a', width: '14px', height: '14px' }} />
                  <span>Title & Date</span>
                </li>
                <li className="feature-list-item">
                  <FontAwesomeIcon icon={faCheck} style={{ color: '#c4714a', width: '14px', height: '14px' }} />
                  <span>Short Description</span>
                </li>
                <li className="feature-list-item">
                  <FontAwesomeIcon icon={faCheck} style={{ color: '#c4714a', width: '14px', height: '14px' }} />
                  <span>Optional Links & Tags</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="heading-md">Why Square Images?</h3>
              <p style={{ fontSize: '15px', color: '#666', lineHeight: '1.7', marginBottom: '1.5rem', fontWeight: '300' }}>
                Most memories are visual. A quick sketch, screenshot, photo, or concept art is enough to remind you of what happened. Keeping entries the same size creates a clean, consistent timeline.
              </p>

              <div className="landing-card" style={{ background: '#fcfbfa' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FontAwesomeIcon icon={faPalette} style={{ color: '#c4714a', width: '16px', height: '16px' }} />
                  <span>Recommended Drawing Tool</span>
                </h4>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '0.75rem', fontWeight: '300' }}>
                  For creating quick visual diary cards, try <strong>Kleki</strong>. Free, lightweight, browser-based.
                </p>
                <a href="https://kleki.com/" target="_blank" rel="noreferrer" style={{ color: '#c4714a', fontSize: '14px', fontWeight: '500' }}>
                  Open Kleki (kleki.com) ↗
                </a>
              </div>
            </div>
          </div>

          {/* Intentionally Simple Box */}
          <div className="callout-box" style={{ marginTop: '3rem' }}>
            <h3 className="heading-md" style={{ marginBottom: '0.5rem' }}>Why It's Intentionally Simple</h3>
            <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.7', marginBottom: '1.25rem', fontWeight: '300' }}>
              Cookie Jar Diaries isn't another social network. There are deliberately <strong>no likes, followers, comments, algorithms, or notifications</strong>.
            </p>
            <p style={{ fontSize: '15px', color: '#111', fontWeight: '500' }}>
              Your diary should feel like you're documenting your journey—even when nobody is watching. The focus is reflection, not validation.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Features Grid */}
      <section id="features" className="landing-section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Everything You Need
            </span>
            <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
              Features
            </h2>
          </div>

          <div className="grid-3col">
            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faImages} style={{ width: '20px', height: '20px' }} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>Visual Timeline</h3>
              <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Organize entries chronologically into visual month blocks.</p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faTags} style={{ width: '20px', height: '20px' }} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>Tag Filtering</h3>
              <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Filter entries instantly by custom tags like Blender or Fitness.</p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faMagnifyingGlass} style={{ width: '20px', height: '20px' }} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>Search Entries</h3>
              <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Search past notes, experiences, and specific learning tips.</p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faLink} style={{ width: '20px', height: '20px' }} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>Attach Links</h3>
              <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Attach relevant project repos, documentation, or links.</p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faBolt} style={{ width: '20px', height: '20px' }} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>Static & Fast</h3>
              <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Zero backend, zero database. Deploy anywhere for free.</p>
            </div>

            <div className="landing-card">
              <div style={{ color: '#c4714a', marginBottom: '0.75rem' }}>
                <FontAwesomeIcon icon={faDatabase} style={{ width: '20px', height: '20px' }} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '0.5rem' }}>Own Your Data</h3>
              <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Store locally or host publicly using GitHub Pages.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Privacy & Who Is This For? */}
      <section id="privacy" className="landing-section">
        <div className="container">
          <div className="grid-2col">
            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Privacy First
              </span>
              <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
                Privacy Options
              </h2>
              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
                  <FontAwesomeIcon icon={faLock} style={{ color: '#c4714a', width: '16px', height: '16px' }} />
                  <span>Keep It Private</span>
                </h4>
                <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Store everything locally on your computer. Perfect for personal notes.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '16px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.35rem' }}>
                  <FontAwesomeIcon icon={faGlobe} style={{ color: '#c4714a', width: '16px', height: '16px' }} />
                  <span>Publish It</span>
                </h4>
                <p style={{ fontSize: '14px', color: '#666', fontWeight: '300' }}>Host for free using GitHub Pages and share your journey with others.</p>
              </div>
            </div>

            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Audience
              </span>
              <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
                Who Is This For?
              </h2>
              <p style={{ fontSize: '15px', color: '#666', marginBottom: '1rem', fontWeight: '300' }}>
                Useful for anyone who wants to document progress visually:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Artists', 'Game Developers', 'Designers', 'Students', 'Writers', 'Programmers', 'Fitness Enthusiasts', 'Makers', 'Lifelong Learners'].map((item) => (
                  <span key={item} style={{ padding: '5px 12px', background: '#ffffff', border: '1px solid #e0e0db', borderRadius: '16px', fontSize: '13px', color: '#444' }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Live Demo & My Diary */}
      <section id="my-diary" className="landing-section" style={{ background: '#f8f8f5' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '750px' }}>
          <span style={{ fontSize: '13px', fontWeight: '600', color: '#c4714a', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live Experiment
          </span>
          <h2 className="heading-lg" style={{ marginTop: '0.5rem' }}>
            See It In Action
          </h2>
          <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.7', marginBottom: '1.75rem', fontWeight: '300' }}>
            I've been using this system for around <strong>six months</strong> to document projects, ideas, experiments, and personal growth.
          </p>
          <a
            href={siteConfig.author.diaryUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-cta btn-cta-dark"
            style={{ padding: '14px 32px', fontSize: '16px' }}
          >
            Explore Live Demo (themiu.github.io/Miu-Diary) ↗
          </a>
        </div>
      </section>
    </>
  );
}
