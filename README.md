# ISWOR Foundation — Website Design & Development Guide

## 1. Project Overview

ISWOR Foundation is a spiritual and charitable foundation website being developed using Next.js, TypeScript and Tailwind CSS.

The website will be a premium, modern, visually rich and responsive static website.

The primary objective is to establish a strong digital identity for the foundation while making its information, activities, events and other resources accessible to visitors.

### Technology Stack

- Next.js with App Router
- TypeScript
- Tailwind CSS
- React Server Components by default
- Vercel for deployment
- Static content with no database or backend

### Core Principles

1. Premium visual design.
2. Minimal, purposeful layouts.
3. Strong visual storytelling.
4. Consistent reusable components.
5. Subtle micro-animations.
6. Responsive design across all devices.
7. Accessibility and performance.
8. Maintainable, well-structured code.

---

## 2. Visual Direction

### Approved Design Direction

The approved direction is inspired primarily by the Universal Peace Sanctuary website.

The design should communicate:

- Spirituality
- Peace
- Faith
- Trust
- Tradition
- Elegance
- Warmth

The website should feel like a professionally designed spiritual institution's digital presence, rather than a generic religious website template.

### Design Characteristics

- Full-width architectural hero imagery.
- Elegant and spacious navigation.
- Refined typography.
- Warm white backgrounds.
- Restrained golden-yellow accents.
- Generous whitespace.
- Large, high-quality imagery.
- Clean section transitions.
- Subtle animations and transitions.

### Important Design Rule

The website must not become cluttered with unnecessary icons, decorative elements, cards, gradients or animations.

Every visual element must have a clear purpose.

The design should achieve a premium appearance through typography, composition, imagery, spacing and restraint.

---

## 3. Colour System

The primary colour direction is white and yellow.

The following values are the initial design tokens and may be refined after reviewing the official ISWOR Foundation logo.

| Token | Hex | Usage |
|---|---|---|
| Background | `#FFFEFA` | Primary page background |
| Background Secondary | `#F7F3E8` | Alternate section backgrounds |
| Primary Accent | `#D9A72E` | Buttons, links and important accents |
| Accent Hover | `#BD8C22` | Hover states |
| Text Primary | `#292820` | Headings and primary text |
| Text Secondary | `#6B665D` | Descriptions and supporting text |
| Border | `#E8E1D5` | Subtle borders and dividers |
| White | `#FFFFFF` | Cards and contrasting surfaces |

### Colour Usage Rules

- White and warm white should dominate the website.
- Golden yellow should be used selectively.
- Avoid large areas of saturated yellow.
- Avoid unnecessary gradients.
- Avoid introducing additional accent colours without approval.
- Maintain sufficient contrast between text and backgrounds.
- Do not use gold for small text if contrast is insufficient.

The website should feel warm and elegant, not bright, flashy or overly decorative.

---

## 4. Typography

### Primary Heading Font

Cormorant Garamond

Use for:

- Hero headings.
- Major section headings.
- Editorial headings.
- Important introductory statements.

The serif typography should create an elegant, spiritual and established visual identity.

### Body Font

DM Sans

Use for:

- Body text.
- Navigation.
- Buttons.
- Descriptions.
- Supporting information.
- Forms and other interface elements.

### Typography Guidelines

- Headings should have a clear hierarchy.
- Avoid excessive font weights.
- Use comfortable line heights.
- Keep paragraphs reasonably short.
- Avoid unnecessarily long text blocks.
- Use uppercase text sparingly for small labels and navigation.
- Avoid excessive letter spacing in body text.

### Initial Typography Scale

| Element | Desktop | Mobile |
|---|---|---|
| Hero heading | 64–80px | 40–48px |
| Section heading | 44–56px | 32–40px |
| Subsection heading | 28–36px | 24–30px |
| Body text | 16–18px | 15–17px |
| Small label | 11–13px | 11–12px |

These are starting values. Actual sizes should be adjusted according to the final composition.

Use responsive Tailwind typography utilities rather than fixed desktop-only sizes.

### Font Loading

Use `next/font` where possible.

If the selected fonts are available through Google Fonts, use the Next.js font integration rather than importing fonts through external CSS.

If the foundation provides approved local fonts, use the existing `public/fonts/` directory.

---

## 5. Homepage Design

The homepage is the primary visual focus of the project.

It should follow the approved full-width architectural hero direction.

### Homepage Structure

1. Header and navigation.
2. Full-width hero section.
3. Foundation introduction.
4. Activities and initiatives.
5. Events or announcements.
6. Darshan or media section.
7. Donation section, if applicable.
8. Footer.

The final order and content may be refined after the foundation's actual activities and priorities are confirmed.

### Hero Section

The hero should occupy a substantial portion of the initial viewport.

#### Layout

- Full-width architectural or spiritual imagery.
- Text positioned toward the left.
- Main visual positioned toward the right or centre-right.
- Generous whitespace around the text.
- Header positioned at the top of the hero.
- Strong visual connection between the hero and the next section.

The layout should be responsive and adapt naturally to smaller screens.

#### Hero Content

The hero should contain:

- A small introductory label.
- A large, elegant heading.
- A short supporting description.
- A primary call-to-action.

The exact wording must come from approved foundation content.

Do not invent organisational claims, activities, history or achievements.

#### Hero Imagery

Preferred image direction:

- Actual ISWOR Foundation temple or spiritual centre, if available.
- Approved architectural photographs.
- High-quality architectural imagery.
- An approved custom architectural illustration.

The imagery should feel serene, warm and visually rich.

Avoid generic stock imagery where actual foundation imagery is available.

Do not use AI-generated temple imagery as a representation of the actual foundation.

#### Image Treatment

- Use large, high-quality images.
- Preserve the architectural subject.
- Use appropriate object positioning.
- Avoid excessive image overlays.
- Avoid excessive blur.
- Avoid artificial-looking gradients.
- Ensure text remains readable over the image.

The hero should feel immersive and elegant without sacrificing readability.

### Hero Buttons

The primary CTA should use the golden-yellow accent.

Possible button labels include:

- Discover ISWR
- Explore the Foundation
- Learn More

Use only wording appropriate to the actual destination.

The primary button should have a subtle hover transition and clear focus state.

A secondary CTA may be added if it serves a genuine purpose.

Do not add multiple competing primary buttons.

---

## 6. Header and Navigation

The header should feel elegant, minimal and professional.

### Desktop Navigation

The header should contain:

- Foundation logo and name.
- Main navigation links.
- A prominent Donate button, if donations are an important website goal.

Navigation should have generous horizontal spacing.

### Header Appearance

The preferred appearance is a transparent or softly translucent header over the hero image.

The exact treatment should depend on image contrast and readability.

If a transparent header is unsuitable, use a warm-white header with a subtle border.

Do not introduce heavy shadows or thick borders.

### Navigation Behaviour

- Smooth hover transitions.
- Clear active page indication.
- Accessible keyboard navigation.
- Responsive mobile navigation.
- Consistent spacing.
- No unnecessary dropdowns.

### Mobile Navigation

On mobile:

- Display the foundation logo or brand name.
- Use an accessible menu toggle.
- Present navigation links in a clean vertical layout.
- Ensure the menu can be opened and closed easily.
- Keep the Donate CTA accessible.

Avoid complicated menu animations.

---

## 7. Section Design

### Foundation Introduction

This section should introduce the foundation and its purpose.

Design direction:

- Warm-white or ivory background.
- Centered or carefully aligned content.
- Elegant section heading.
- Short, readable description.
- Generous vertical spacing.

Avoid unnecessary decorative cards.

### Activities Section

Activities should be presented using actual foundation content and imagery.

Possible layout:

- Large editorial images.
- Clean image-and-text arrangements.
- A restrained grid where appropriate.
- Simple links to learn more.

Avoid excessive icons and repetitive card layouts.

### Events Section

Events should be easy to browse and understand.

Use a simple, consistent layout.

Only display event dates, locations and information that have been provided or approved.

If no event information is available, do not create fake events.

### Media and Darshan Section

Use a visually rich presentation of approved photographs or videos.

Prioritise:

- Image quality.
- Consistent aspect ratios.
- Clean spacing.
- Accessible image descriptions.
- Efficient loading.

Do not autoplay audio or video.

### Donation Section

If donations are a primary goal, the donation section should be visually prominent without making the entire website feel transactional.

Use:

- A clear heading.
- A short explanation.
- One prominent CTA.
- A restrained background treatment.

Do not implement payment functionality unless it is explicitly required and approved.

### Footer

The footer should contain relevant information such as:

- Foundation name and logo.
- Navigation links.
- Contact information.
- Address, if provided.
- Social media links, if available.
- Copyright information.

Keep it clean and structured.

Do not invent contact details or social media accounts.

---

## 8. Layout and Spacing System

The website should use a consistent spacing system.

### Container

Use a reusable `Container` component to maintain consistent horizontal alignment.

The maximum content width should be approximately 1280px, with responsive horizontal padding.

Full-width hero imagery may extend beyond the standard content container.

### Spacing

Use Tailwind's spacing utilities consistently.

Recommended general spacing:

- Small elements: 8–16px.
- Component spacing: 16–32px.
- Section spacing: 64–112px on desktop.
- Section spacing: 48–72px on mobile.

These are guidelines rather than rigid requirements.

Avoid inconsistent spacing values across similar components.

### Borders and Corners

- Prefer subtle borders.
- Use rounded corners sparingly.
- Avoid excessive rounded cards.
- Avoid unnecessary pill-shaped elements.
- Keep buttons and interface elements visually consistent.

The website should feel elegant and architectural, not like a generic SaaS dashboard.

---

## 9. Micro-Animations and Transitions

Animations should improve the experience without distracting from the content.

### Approved Animation Direction

- Subtle fade-in effects.
- Gentle upward reveal animations.
- Small image transitions.
- Smooth button hover states.
- Navigation underline transitions.
- Subtle image scale on hover where appropriate.

### Animation Timing

Use short, natural transitions.

Suggested durations:

| Interaction | Duration |
|---|---|
| Button hover | 180–250ms |
| Navigation hover | 180–250ms |
| Image hover | 300–500ms |
| Section reveal | 500–800ms |

Use ease-out or similarly natural easing.

### Scroll Reveals

Scroll reveals may be used for selected sections.

They should not be applied indiscriminately to every element.

Avoid:

- Large vertical movements.
- Excessive parallax.
- Flashy animations.
- Repeated bouncing.
- Long animation delays.
- Animations that interfere with reading.

Respect `prefers-reduced-motion`.

### Implementation

Start with Tailwind transitions and lightweight CSS-based effects.

Do not install an animation library unless a specific design requirement justifies it.

Use reusable animation utilities or components only when they provide a clear benefit.

---

## 10. Responsive Design

The website must work across:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

### Desktop

Prioritise the full-width architectural hero, spacious navigation and elegant typography.

### Tablet

Adjust text widths, image positioning and section spacing.

Avoid simply shrinking the desktop layout.

### Mobile

- Stack hero content and imagery appropriately.
- Ensure the heading remains readable.
- Maintain sufficient spacing.
- Use a mobile navigation menu.
- Avoid horizontal overflow.
- Keep buttons accessible.
- Optimise image sizes.
- Reduce unnecessary animations.

The mobile experience must feel intentionally designed, not like a compressed desktop website.

---

## 11. Reusable Component Guidelines

The existing project structure should be maintained.

### Layout Components

`Header.tsx`

Shared website header and brand identity.

`Navbar.tsx`

Desktop navigation.

`MobileMenu.tsx`

Mobile navigation and menu interactions.

`Footer.tsx`

Shared footer.

### UI Components

`Button.tsx`

Reusable button with consistent variants.

`Container.tsx`

Shared content-width wrapper.

`SectionHeading.tsx`

Reusable section heading and optional description.

`Reveal.tsx`

Reusable wrapper for selected reveal animations.

### Homepage Components

- `HeroSection.tsx`
- `AboutSection.tsx`
- `ActivitiesSection.tsx`
- `EventsSection.tsx`
- `DonationSection.tsx`

Each component should have a clear responsibility.

Use TypeScript props for reusable content.

Avoid creating components for trivial elements unless reuse or maintainability justifies it.

---

## 12. Tailwind CSS Conventions

Tailwind CSS is the only styling system for the project.

### Requirements

- Use Tailwind utility classes.
- Avoid component-specific stylesheets.
- Avoid CSS modules.
- Avoid styled-components.
- Avoid CSS-in-JS.
- Avoid unnecessary custom CSS classes.
- Keep `globals.css` minimal.

Use Tailwind's supported configuration approach for the installed version.

Define reusable design tokens using the appropriate Tailwind configuration or CSS-first theme mechanism for that version.

Do not introduce a separate styling system.

### Component Styling

Prefer readable and consistent utility classes.

If a component becomes difficult to maintain because of repeated class combinations, consider a small reusable component or utility.

Do not over-engineer the styling architecture.

---

## 13. Performance and Static Website Requirements

The website should be optimised for fast loading and static deployment.

### Requirements

- Prefer React Server Components.
- Use Client Components only when interaction requires them.
- Optimise images using Next.js Image where appropriate.
- Use appropriate image dimensions and aspect ratios.
- Avoid unnecessary JavaScript.
- Avoid unnecessary dependencies.
- Avoid database and backend infrastructure.
- Avoid unnecessary API routes.
- Avoid unnecessary global state management.

The website must remain suitable for deployment on Vercel.

Use static generation wherever appropriate.

Do not enable fully static export unless the project requirements and deployment configuration justify it.

### Image Performance

- Use appropriately sized images.
- Avoid loading unnecessarily large images.
- Provide meaningful alt text.
- Prioritise the hero image where appropriate.
- Lazy-load below-the-fold imagery.
- Avoid layout shifts caused by missing image dimensions.

---

## 14. Accessibility

The website must follow accessible design and implementation practices.

Requirements:

- Semantic HTML.
- Accessible navigation.
- Keyboard-accessible controls.
- Visible focus states.
- Appropriate image alt text.
- Sufficient colour contrast.
- Accessible mobile menu.
- Reduced-motion support.
- Descriptive link labels.

Do not rely solely on colour to communicate important information.

---

## 15. Content and Asset Guidelines

All website content must be based on actual ISWOR Foundation information.

Do not invent:

- Foundation history.
- Religious teachings or claims.
- Charitable activities.
- Events.
- Achievements.
- Contact information.
- Donation details.

### Asset Organisation

Use the existing public directories:

- `public/images/logo/`
- `public/images/banners/`
- `public/images/activities/`
- `public/images/events/`
- `public/images/darshan/`
- `public/documents/`
- `public/videos/`
- `public/audio/`

Use descriptive filenames.

Keep assets organised by purpose.

Do not introduce placeholder imagery into the final website without approval.

---

## 16. Development Workflow

Development should proceed in the following order.

### Phase 1 — Project Setup

- Verify Next.js, TypeScript and Tailwind configuration.
- Verify existing routes.
- Verify reusable components.
- Verify static deployment readiness.

### Phase 2 — Design Foundation

- Finalise colours.
- Finalise typography.
- Establish spacing and layout conventions.
- Define reusable button and section styles.
- Establish animation principles.

### Phase 3 — Homepage

- Implement the header.
- Implement the hero section.
- Implement the foundation introduction.
- Implement activities.
- Implement events.
- Implement media and donation sections as appropriate.
- Implement the footer.

### Phase 4 — Remaining Pages

Implement the remaining routes using the established design system.

### Phase 5 — Polish

- Responsive testing.
- Accessibility review.
- Performance review.
- Animation refinement.
- SEO metadata.
- Vercel deployment verification.

---

## 17. Final Design Rules

These rules must be followed throughout development.

1. Maintain the approved premium architectural visual direction.
2. Use white and golden yellow as the primary colour identity.
3. Prioritise actual foundation imagery.
4. Keep layouts spacious and purposeful.
5. Avoid generic religious website templates.
6. Avoid unnecessary icons and decorative elements.
7. Avoid excessive cards and gradients.
8. Use elegant typography consistently.
9. Keep animations subtle and purposeful.
10. Maintain reusable components.
11. Keep the website lightweight.
12. Do not invent foundation content.
13. Do not change the approved design direction without approval.

**The final website should feel like a premium, established spiritual foundation's digital presence: elegant, welcoming, visually rich, peaceful and trustworthy.**