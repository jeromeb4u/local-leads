# LocalLeads — Product Specification

## 1. Concept & Vision

LocalLeads is a lead generation and smart quoting platform for local service businesses (HVAC, landscaping, cleaning, home renovation). It cuts through the Google/Yelp noise by giving service businesses their own branded lead capture page with an embedded quote calculator. Visitors answer 5 questions, get an instant estimate range, and their contact info lands directly in a CRM — complete with SMS and email follow-up sequences. The vibe is bold, confident, and conversion-obsessed.

**Tagline:** More Leads. Better Leads. No Marketing Degree Required.

---

## 2. Design Language

### Aesthetic Direction
Dark, premium SaaS with sharp energy. Think high-converting fintech meets local trade tool — deep navy backgrounds, punchy orange CTAs, sky blue accents. Every section is conversion-motivated.

### Color Palette
| Token         | Hex       | Usage                          |
|---------------|-----------|--------------------------------|
| `background`  | `#0f172a` | Page background                |
| `surface`     | `#1e293b` | Cards, sections                |
| `border`      | `#334155` | Dividers, card borders         |
| `primary`     | `#fb923c` | CTAs, highlights, primary actions |
| `secondary`   | `#38bdf8` | Accents, links, secondary elements |
| `success`     | `#4ade80` | Positive states, checkmarks    |
| `text`        | `#f8fafc` | Headings, primary text         | 
| `muted`       | `#94a3b8` | Subtext, captions              |

### Typography
- **Font:** Inter (Google Fonts) — clean, modern, highly legible
- **Headings:** Bold, large, high contrast against dark background
- **Body:** Regular weight, comfortable line-height

### Spatial System
- Section padding: `py-20` (80px top/bottom)
- Card padding: `p-8`
- Component gap: `gap-6` to `gap-8`
- Max content width: `max-w-6xl` centered

### Motion Philosophy
- Subtle hover lifts on cards (`hover:-translate-y-1`, `transition-all duration-300`)
- Button press effects (`active:scale-95`)
- No excessive animation — energy through color and layout, not motion

---

## 3. Layout & Structure

### Page Sections (top to bottom)
1. **NavBar** — Logo | Features | Lead Calc | Pricing | Login | Get Leads button
2. **Hero** — Full-width bold headline, subheadline, dual CTAs
3. **Lead Calculator Preview** — Interactive 5-step quiz UI mockup in a card
4. **Features Grid** — 6 features in a 3×2 grid
5. **How It Works** — 4 horizontal steps with icons
6. **Stats** — 3 bold numbers showcasing platform impact
7. **Testimonials** — 3 cards from local business owners
8. **Pricing** — 3-column pricing cards (Starter / Growth / Pro)
9. **CTA Banner** — Final conversion push
10. **Footer** — Logo, tagline, link columns

### Responsive Strategy
- Mobile-first, breakpoints at `sm`, `md`, `lg`
- Grid columns: 1 (mobile) → 2 (tablet) → 3 (desktop)
- NavBar collapses to hamburger on mobile

---

## 4. Features & Interactions

### Lead Calculator Quiz (Preview)
- 5 questions with progress indicator
- Q1: Service Type (HVAC / Landscaping / Cleaning / Home Renovation)
- Q2: Property Size (studio / 1BR / 2BR / 3BR / 4BR+)
- Q3: Job Urgency (ASAP / Within 2 weeks / Within a month / Just exploring)
- Q4: ZIP Code (text input)
- Q5: Contact Info (Name + Phone)
- Progress bar advances after each step
- Final step shows a fake estimate range + "Get Your Full Quote" CTA
- States: idle, active step, answered, completed

### Features Grid (6 cards)
1. Smart Quote Calculator
2. Instant Lead Capture
3. SMS Auto-Responders
4. Email Sequences
5. CRM Dashboard
6. Google Reviews Integration

### Pricing Cards
- **Starter — $29/mo:** 100 leads/mo, Email support
- **Growth — $79/mo:** 500 leads/mo, SMS + Email sequences
- **Pro — $149/mo:** Unlimited leads, API access, White-label
- Growth card highlighted with border + "Most Popular" badge

### CTA Button Behavior
- Primary: `bg-primary text-white hover:bg-orange-400 active:scale-95`
- Secondary: `border border-primary text-primary hover:bg-primary/10`
- All CTAs have smooth transitions

---

## 5. Component Inventory

### NavBar
- Logo: text-based "LocalLeads" with orange dot
- Nav links: subtle hover with orange underline
- "Get Leads" button: primary CTA style
- Mobile: hamburger menu with slide-down nav

### Hero
- Headline: 4xl-6xl bold white
- Subheadline: muted color, large text
- Dual CTAs: primary + secondary outline

### QuizCard
- Surface background, rounded-xl, shadow
- Progress bar at top
- Question text bold
- Option buttons with selected/unselected states (border on select)
- Navigation: Back/Next buttons

### FeatureCard
- Icon (Lucide) in orange circle
- Bold title
- Muted description
- Hover lift effect

### TestimonialCard
- Avatar placeholder (initials in orange circle)
- Quote text
- Name + business type

### PricingCard
- Plan name + price
- Feature list with checkmarks
- CTA button
- "Most Popular" badge on Growth tier

### Footer
- 3 column layout: Brand | Product | Contact
- Muted text, subtle links

---

## 6. Technical Approach

### Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (with `@import "tailwindcss"` + `@theme {}`)
- **Icons:** Lucide React
- **Fonts:** Inter via `next/font/google`
- **Deploy:** Vercel via `npx vercel`

### File Structure
```
local-leads/
├── SPEC.md
├── package.json
├── next.config.js
├── tsconfig.json
├── postcss.config.js
├── .gitignore
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── components/
    └── [all section components inline in page.tsx for simplicity]
```

### Key Decisions
- Single-page app for marketing landing page
- All components defined within page.tsx for portability
- No backend required for the landing page (static marketing content)
- Quiz is client-side interactive state
- Tailwind v4 with CSS variables for custom theme colors
