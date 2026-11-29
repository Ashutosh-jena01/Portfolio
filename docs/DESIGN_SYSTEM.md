# Design System

## Identity

Beyond the Cloud is a premium, professional, cinematic space-exploration portfolio. The balance is approximately 90% professional and 10% futuristic.

Use premium editorial typography, realistic space visuals, minimal navigation, generous whitespace and restrained purposeful animation. Avoid excessive neon, gaming-style interfaces and unnecessary visual clutter.

## Typography

- Primary: Satoshi
- Secondary: Space Grotesk
- Technical: JetBrains Mono

The global CSS loads official local variable WOFF2 assets with `font-display: swap`, then falls back to local system families. `font-display`, `font-body` and `font-mono` tokens preserve the existing hierarchy. Responsive display and lead typography uses `clamp()`. No external runtime font request is used.

## Semantic tokens

The dark default theme maps Obsidian to the page background, Graphite to surfaces, a darker elevated surface to raised panels, Lunar White to primary text, Titanium to secondary text, and Cosmic Blue to accents. Additional semantic tokens cover muted text, borders, focus, selection, success, warning and error states. Radius and shadow tokens are also defined through Tailwind CSS v4's CSS-first `@theme` configuration.

The temporary preview demonstrates typography, palette, spacing, borders, responsive behavior and existing service health indicators. It is not the final portfolio homepage.

## Application layout

The global shell uses a semantic main landmark, skip-to-content link, responsive `design-container`, reusable section spacing and stable section identifiers. The active structural order is `home`, `about`, `skills`, `education`, `certifications`, `projects`, `experience`, `contact`; Education and Credentials remain visible during local development even when their data arrays are empty. The active application includes the floating responsive navigation, CSS cinematic space environment, hero composition, the implemented Mission Archives section and the structural Flight Path and Contact placeholders. The planet visual remains deferred and is not rendered.

The floating navigation uses the existing Graphite/Obsidian surfaces, subtle borders, restrained backdrop blur and Cosmic Blue for the “Let’s Talk” action. It collapses to an accessible disclosure menu at the medium breakpoint without adding glassmorphism or unrelated visual effects.

## Responsive and motion tokens

The layout is mobile-first and fluid across 320px through wide desktop widths. Content uses the existing `design-container`, responsive section spacing and safe-area-aware fixed navigation. Global motion tokens cover instant, fast (150ms), normal (200ms), navigation (300ms), reveal (600ms) and cinematic (1000ms) categories, with standard, entrance, exit and deceleration easing tokens. Placeholder portfolio sections remain static; the development preview demonstrates only the foundational transitions.

The Phase 3.1 hero background uses Obsidian as its base, irregular low-opacity Lunar White/Titanium/Cosmic Blue star layers, restrained right-weighted blue atmospheric forms and an Obsidian horizon fade. The hero/About boundary is intentionally seamless; the global section border system remains unchanged. Phase 3.2 adds a left-weighted editorial headline and CTA composition while preserving the same typography, navigation and palette.

Phase 3.3 is temporarily deferred while the final hero visual is decided. The preserved implementation includes a texture-backed Earth-inspired planet, but it is not rendered or included in the active production graph. The current hero uses the approved editorial typography and Phase 3.1 atmospheric background.

The Phase 3.2 headline uses a deliberate two-line desktop composition (`Beyond` / `the Cloud.`). The second line is kept together only at wide desktop widths; tablet and mobile layouts may wrap naturally to avoid clipping.

Phase 3.4–3.6 add coordinated CSS entrance animation, fine-pointer parallax, a restrained hero scroll transition and reusable IntersectionObserver scroll reveals. These effects use existing motion tokens, CSS opacity/transforms and reduced-motion alternatives; hero text and controls remain stationary during decorative movement. Scroll reveals support base delays and indexed sequential child staggering.

Phase 3.8.2 refines the existing space environment with denser irregular stars, restrained luminous halos, asynchronous limited twinkle and richer right-weighted Cosmic Blue atmospheric depth. Obsidian remains dominant behind the hero copy, and the approved typography, layout and palette are unchanged.

## Phase 4.1 About section

The About section introduces a restrained editorial two-column profile layout: verified identity and designation content on the left, and a neutral CSS portrait placeholder on the right until an approved personal photograph is provided. The section uses the existing `Section` and `ScrollReveal` primitives, preserves the `about` anchor, and conditionally presents a résumé action only when a verified public PDF is available. Current copy remains first-person and intentionally limited to confirmed information.

Phase 4.2 adds a `02 / Professional Snapshot` row beneath About. Cards use Graphite/Obsidian surfaces, subtle borders, Cosmic Blue line icons and restrained hover movement. Unsupported experience, academic and cloud/DevOps details remain explicitly pending rather than being presented as claims.

Phase 4.3 adds a `03 / Technical Universe` category foundation beneath the professional snapshot. Phase 4.4 replaces the static grid with a restrained hybrid constellation explorer: an SVG network, a selected-category detail panel and six compact icon button cards. Small luminous nodes, static star depth and radial atmospheric layers provide visual richness without filters, loops or 3D rendering. The cards remain the accessible alternative to the visualization; technology tags appear only when verified records are added.

Phase 3.7 responsive auditing preserves this composition across the 320px–2560px range, keeps the hero CTA stack fluid on narrow screens, and gives floating navigation controls a minimum 44px touch target without changing their visual language.

## Reusable UI conventions

UI primitives use semantic native elements, existing typography/color tokens, modest radii and lightweight color transitions. Buttons are reserved for actions, links for navigation, cards are optional non-interactive surfaces, tags are non-interactive labels, and status indicators pair color with text. Icons are inline SVGs using `currentColor`; decorative icons are hidden from assistive technology.

## Color palette

| Token | Hex |
|---|---|
| Obsidian | `#08090B` |
| Graphite | `#14161B` |
| Lunar White | `#F5F5F5` |
| Titanium | `#969DA8` |
| Cosmic Blue | `#7695C9` |

## Planned visual language

Cinematic space hero, oversized animated professional typography, floating navigation, professional about section, interactive planetary skill visualization, mission-based project archives, constellation-inspired experience timeline, certifications, interactive lunar landscape footer, astronaut/rover/satellite/rocket interactions, rocket return-to-top interaction and NOVA AI assistant. These are future requirements and are not implemented in Phase 1.

## Phase 4.5 academic journey

The `04 / ACADEMIC JOURNEY` Education section sits between Skills and Projects. Its vertical timeline uses existing editorial borders, Cosmic Blue nodes and restrained spacing; the public entry list remains empty until the proposed academic records are verified.

The `05 / PROFESSIONAL CREDENTIALS` section follows Education and uses restrained horizontal credential cards with inline category icons, Graphite surfaces and conditional actions. No provisional credential records or non-functional buttons are displayed.

## Phase 5.1 mission archives foundation

The `06 / SELECTED WORK` Mission Archives foundation replaces the Projects reserved-section shell without adding project cards or empty-state messaging. `ProjectsSection` preserves the existing section rhythm, heading hierarchy and project anchor while the typed project data remains empty pending verified records.

Phase 5.2 adds a responsive Featured Project showcase with a 55/45 editorial visual-to-information balance on desktop and a visual-first stack on mobile. Approved project media uses an aspect-ratio-stable image frame; records without approved visuals use a neutral pending-approval fallback.

Phase 5.3 adds a responsive two-column Project Archive grid at tablet/desktop widths and a single-column mobile layout. Archive cards use Graphite surfaces, restrained borders, compact tags, stable visual frames and no project count or empty-state messaging when records are absent.

Phase 5.4 adds minimal wrapping pill controls above populated archive grids. All Missions is the default, selected controls use Cosmic Blue emphasis, and filtered result counts and concise reset states appear only when archive records exist.

Phase 5.5 adds a restrained project-details presentation at `/projects/:slug`, using the existing project visual, tags, links, spacing and motion tokens. It is intentionally concise and omits long-form case studies, separate challenge/solution sections, architecture diagrams, galleries and previous/next navigation.

Phase 5.7 preserves the approved Mission Archives layout across responsive widths and records user-confirmed acceptance for the featured showcase, archive spacing, filtering, Explore Mission navigation, details appearance, Back to Missions, refresh, browser history and mobile overflow behavior.

Major portfolio section headings use the shared editorial treatment: Satoshi display typography, `clamp(2.75rem, 6vw, 5.5rem)`, `leading-[0.94]`, `tracking-[-0.065em]`, Lunar White text and a Cosmic Blue period, with the established eyebrow and `mt-6` supporting-description rhythm. This applies consistently to About, Skills, Education, Credentials, Mission Archives, Flight Path and Contact.

## Phase 4.7 integration

Implemented sections retain their distinct visual roles and numbering through `07 / FLIGHT PATH`, with `08` reserved for Contact. Empty data-driven sections do not reserve unnecessary vertical space in the public page.

