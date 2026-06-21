# Astra Admissions Design System

## Design Language

Astra uses a trust-first premium product language: calm institutional navy, crisp digital blue, disciplined spacing, soft elevation, and restrained motion. The system should feel ambitious to students and credible to parents.

## Tokens

- Color: defined as CSS variables in `app/globals.css` with semantic roles for primary, accent, muted, success, warning, destructive, surfaces, borders, and text hierarchy.
- Typography: `Plus Jakarta Sans` for display and headings, `Inter` for body. Use `.type-display-xl`, `.type-display-lg`, `.type-h1`, `.type-h2`, `.type-h3`, `.type-h4`, `.type-body-lg`, `.type-body`, `.type-caption`, `.type-micro`, and `.type-button`.
- Spacing: 4px rhythm with section padding from 72px to 120px. Use `container-premium`, `container-reading`, `section-padding`, and `section-tight`.
- Radius: pills for CTAs, 16-24px for cards and fields, 32px for major conversion panels.
- Shadows: `quiet` for contained surfaces, `soft` for cards, `lift` for hero and conversion areas.

## Components

- Buttons: `default`, `accent`, `secondary`, `ghost`, `quiet`, and `link`, with loading and disabled states.
- Cards: `default`, `quiet`, `elevated`, `glass`, `inverse`, and `outline`, with optional interactive lift.
- Forms: `Input`, `Textarea`, `Select`, and `Field`, with default, error, and success states.
- Icons: Lucide React only, preferably wrapped with `SystemIcon` for tone and size consistency.
- Motion: `Reveal` for scroll entrances; counters animate once when visible.

## Composition Rules

- Hero: one emotionally clear promise, one primary CTA, restrained proof nearby.
- Trust strip: compact, factual, low decoration.
- Program cards: lead with outcome and proof, not syllabus.
- Placements: combine hard numbers with process credibility.
- Testimonials: separate student, parent, and alumni proof.
- Faculty: credential-forward, calm, not decorative.
- Campus gallery: aspirational image zones with short labels.
- Scholarships: objection-reducing, reassuring, direct.
- CTA sections: decisive headline, low-friction form, no unnecessary fields.

## Accessibility

All interactive controls use visible focus rings, accessible labels, strong contrast, and touch-friendly heights. Motion respects `prefers-reduced-motion`.
