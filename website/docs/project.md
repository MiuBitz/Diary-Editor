# Cookie Jar Diaries

## Project Overview

Cookie Jar Diaries is a static website that introduces the Cookie Jar Diaries concept and showcases my own visual diary.

The goal is to create a website that is:

- Simple
- Fast
- Beautiful

This is **not** a web application.

There is:

- No backend
- No database
- No authentication
- No user accounts
- No API

Everything should work as a static website that can be deployed to GitHub Pages.

---

# Tech Stack

Framework

- Next.js (App Router)
- React (JSX)

Styling

- Plain CSS
- CSS Variables

Icons

- Font Awesome

Markdown

- react-markdown

Deployment

- GitHub Pages

---

# Project Goals

The website should:

- Explain the Cookie Jar Diaries concept.
- Showcase my own diary.
- Encourage others to create their own.
- Keep everything lightweight.
- Be beginner friendly.
- Be easy to modify.

---

# Folder Structure

```
app/
    layout.js
    page.js
    globals.css

components/
    Header.jsx
    Hero.jsx
    Navigation.jsx
    Section.jsx
    FeatureCard.jsx
    Button.jsx
    Footer.jsx
    MarkdownRenderer.jsx

content/
    content.md

config/
    site.js

styles/
    variables.css
    animations.css

public/
    images/

utils/
```

---

# Component Rules

Each component should have only one responsibility.

Example

Header

- Navigation only

Hero

- Hero section only

FeatureCard

- One feature card only

Section

- Generic content wrapper

Avoid large components.

Split components whenever they become difficult to read.

---

# Code Style

Use modern React.

Use functional components only.

No class components.

Keep components short.

Prefer descriptive variable names.

Avoid unnecessary comments.

Good code should explain itself.

---

# Configuration

Keep configurable values inside

```
config/site.js
```

Example

- Website title
- Author
- GitHub URL
- Diary URL
- Footer text
- Navigation items

Content should never be hardcoded across multiple files.

---

# Styling Rules

Use plain CSS.

No Tailwind.

No Bootstrap.

No UI libraries.

Use CSS Variables for colors, spacing and typography.

Example

```
--background
--surface
--text
--text-light
--accent
--border
--radius
--shadow
```

---

# Performance

Prioritize performance.

- Static pages
- Lazy-loaded images
- Minimal JavaScript
- Small bundle size

Avoid unnecessary client components.

---

# Accessibility

Use semantic HTML.

Example

```
<header>
<nav>
<main>
<section>
<footer>
```

Every image must have alt text.

Buttons should be keyboard accessible.

Maintain proper heading hierarchy.

---

# Markdown

Website content should come from

```
content/content.md
```

The renderer should support:

- Headings
- Paragraphs
- Lists
- Images
- Links
- Blockquotes
- Code blocks

Avoid hardcoding content into React components.

---

# Future Expansion

The architecture should make it easy to add:

- Documentation
- Installation Guide
- FAQ
- Blog
- Changelog
- Showcase Gallery

without major refactoring.

---

# Things To Avoid

Do not use:

- Tailwind
- Bootstrap
- Material UI
- Chakra UI
- Styled Components
- Redux
- Zustand
- Framer Motion

Keep dependencies minimal.