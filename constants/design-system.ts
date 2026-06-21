export const designSystem = {
  color: {
    primary: "Institutional navy for trust, authority, and high-stakes decisions.",
    accent: "Clear digital blue for conversion actions and progress.",
    teal: "Positive momentum signal for success, safety, and completion.",
    gold: "Measured aspiration signal for awards, scholarships, and opportunity.",
    surfaces: "Warm white and blue-gray surfaces keep the experience premium without feeling cold."
  },
  typography: {
    display: "Plus Jakarta Sans, 800 weight, tight line-height, zero letter-spacing.",
    body: "Inter, 500-700 weights for readable admissions content.",
    rule: "Large type only for hero and section anchors; compact panels use h3/h4 rhythm."
  },
  spacing: {
    scale: "4px base rhythm with section padding from 72px to 120px.",
    rule: "Dense operational UI may tighten; emotional sections breathe."
  },
  radius: {
    controls: "Full pill for CTAs; 16-24px for forms and cards; 32px only for major panels."
  },
  shadows: {
    quiet: "Default contained surfaces.",
    soft: "Premium cards and glass panels.",
    lift: "Hero, modal, and high-value conversion zones."
  },
  motion: {
    reveal: "620ms cubic-bezier(0.22, 1, 0.36, 1), once per viewport.",
    stagger: "40-80ms between related cards.",
    hover: "160-260ms lift, no theatrical movement.",
    counters: "Ease-out count over roughly 70 frames after entering viewport."
  },
  iconography: {
    source: "Lucide React only.",
    stroke: "2px standard stroke; icons sit inside tone containers for feature cards.",
    spacing: "8px gap in labels, 12-20px gap in cards depending on density."
  },
  responsive: {
    breakpoints: "320 base, 375 xs, 768 md, 1024 lg, 1440 3xl.",
    layout: "Single column first; two-column story layouts at lg; card grids expand from 1 to 2 to 3/4."
  }
} as const;
