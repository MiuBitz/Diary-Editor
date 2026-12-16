# Cookie Jar Diaries

## Design Vision

Cookie Jar Diaries should feel like a personal notebook rather than a commercial landing page.

The design should communicate:

- Reflection
- Simplicity
- Calmness
- Creativity
- Personal growth

Visitors should immediately understand that this is a tool for documenting their own journey.

---

# Overall Style

Keywords

- Minimal
- Clean
- Soft
- Spacious
- Modern
- Timeless

Avoid flashy effects.

Avoid oversized gradients.

Avoid heavy animations.

Focus on readability.

---

# Tech

Use

- Plain CSS
- CSS Variables
- Font Awesome
- React Components

No CSS frameworks.

---

# Layout

```
Header

Hero

About

What is a Cookie Jar?

Why Cookie Jar Diaries?

Features

How It Works

Privacy

My Diary

Open Source

Footer
```

Single column layout.

Maximum content width around

```
900px
```

Lots of whitespace.

---

# Header

Sticky navigation.

Logo

Navigation

GitHub button

Mobile menu

Simple underline hover effect.

---

# Hero

Large title

Subtitle

Description

Two buttons

- View My Diary
- GitHub

Illustration on the right (desktop)

Illustration below (mobile)

---

# Sections

Every section should reuse the same Section component.

Structure

```
Title

Subtitle (optional)

Content
```

Maintain consistent spacing throughout the site.

---

# Cards

Feature cards

Rounded corners

16px radius

Light border

Soft shadow

Hover

- Slight lift
- Slightly stronger shadow

No dramatic animations.

---

# Icons

Use Font Awesome.

Suggested icons

- Cookie
- Book
- Image
- Tags
- Chart
- Lock
- Github
- Paint Brush
- Lightbulb
- Code Branch

Icons should be consistent in size.

---

# Buttons

Rounded pill buttons.

Primary

Accent background

Secondary

Outline

Hover

Small scale

Smooth transition

---

# Typography

Google Fonts

Headings

Space Grotesk

Body

Inter

Large line height.

Comfortable reading width.

---

# Colors

Background

```
#FAFAFA
```

Cards

```
#FFFFFF
```

Primary Text

```
#222222
```

Secondary Text

```
#666666
```

Border

```
#E5E5E5
```

Accent

```
#4F46E5
```

Hover

```
#4338CA
```

Shadow

```
rgba(0,0,0,0.05)
```

Use CSS Variables.

---

# Images

Images should have

Rounded corners

Consistent spacing

Responsive sizing

Prefer square images whenever possible.

---

# Footer

Contains

Project name

Short description

GitHub

My Diary

Copyright

Minimal styling.

---

# Responsive Design

Desktop

Two-column hero

Three-column feature grid

Tablet

Two-column layout

Mobile

Everything becomes one column.

Buttons stack vertically.

Navigation collapses into a mobile menu.

---

# Animations

Keep animations subtle.

Use only

- Fade
- Opacity
- TranslateY

Duration

Around

300–400ms

Avoid parallax.

Avoid complex animations.

---

# CSS Organization

Organize CSS into multiple files.

Example

```
globals.css
variables.css
layout.css
header.css
hero.css
buttons.css
cards.css
footer.css
animations.css
```

Keep selectors simple.

Avoid deep nesting.

Avoid !important.

---

# Reusable Components

Create reusable components whenever possible.

Examples

- Header
- Hero
- Section
- Button
- FeatureCard
- Footer
- MarkdownRenderer

Avoid duplicated layouts.

---

# User Experience

The website should feel effortless.

Scrolling should be smooth.

Content should be easy to skim.

Whitespace should help separate ideas.

Everything should feel intentional.

---

# Final Impression

Imagine a blend of:

- GitHub Docs
- Vercel
- Apple
- Linear

Minimal, clean, and thoughtfully designed.

The website should inspire visitors to start documenting their own journey—not because it looks flashy, but because it feels calm, welcoming, and genuine.