# Midnight Obsidian Design System

### 1. Overview & Creative North Star
**Creative North Star: The Cinematic Explorer**
Midnight Obsidian is a high-end editorial design system built for immersive, storytelling-driven interfaces. It rejects the "standard dashboard" aesthetic in favor of dramatic contrast, intentional asymmetry, and deep tonal layering. The system is designed to make the user feel like they are interacting with a premium documentary or a curated travel exhibition. By utilizing large-scale typography, parallax depth, and a moody "dark mode first" philosophy, it creates an atmosphere of mystery and prestige.

### 2. Colors
The palette is rooted in Earth-toned neutrals and "Charcoal" blacks, punctuated by a striking "Gold Leaf" primary.

- **Primary Role:** `#d39e17` (Gold). Used for calls to action, active navigation indicators, and branding accents.
- **Surface & Charcoal:** The system uses a specialized `#1a1710` (Charcoal) for sectioning, distinct from the `#211d11` deep background.
- **The "No-Line" Rule:** Sectioning must never use 1px solid borders. Boundaries are established through:
    - **Background Shifts:** Moving from `background` to `surface_container_low`.
    - **Subtle Gradients:** Using linear-gradient overlays (e.g., `from-black/60 to-transparent`).
- **Surface Hierarchy & Nesting:** Use `surface_container` levels to differentiate "floating" UI like the bottom stats bar from the "base" background.
- **Glass & Gradient Rule:** Interactive elements or floating panels should utilize `backdrop-blur-md` (12px) and a semi-transparent white/5% or white/10% background to maintain context while adding depth.

### 3. Typography
The system employs a sophisticated mix of three distinct font voices:
- **Display (Plus Jakarta Sans):** The workhorse font, used for readability and structured data.
- **Accent (Bebas Neue):** High-impact, all-caps, ultra-tight tracking for "Section Headers" and hero statements.
- **Signature (Dancing Script):** Used for "human" touches, annotations, and editorial sub-captions, often layered with Accent text.

**Typographic Rhythm (Based on Source Ground Truth):**
- **Hero Display:** `12vw` or `180px` (Bebas Neue) for maximum impact.
- **Editorial Title:** `3rem` to `4.5rem` for cinematic sub-headers.
- **Body Large:** `1.125rem` (18px) for readability in descriptions.
- **Label / Overline:** `10px` or `12px` with extreme letter spacing (`0.4em`) for a premium watch-brand aesthetic.

### 4. Elevation & Depth
Midnight Obsidian rejects "elevation-via-shadow" in favor of **Tonal Layering** and **Atmospheric Perspective**.

- **The Layering Principle:** Depth is created by stacking a `glass-card` (12px blur) over a `parallax-bg`. 
- **Ambient Shadows:** Only used for prominent foreground elements. The system uses a `shadow-2xl` profile: `0 25px 50px -12px rgba(0, 0, 0, 0.25)`.
- **The "Ghost Border" Fallback:** If an edge is absolutely required, use `border-white/10` or `border-primary/20`.
- **Cinematic Parallax:** Images should overflow their containers and move slightly during scroll (e.g., -10% to 10% translation) to simulate three-dimensional depth.

### 5. Components
- **Buttons:**
    - **Primary:** Sharp corners (`0.125rem`), all-caps, tracking `0.2em`. Background `#d39e17`, Text `#211d11`.
    - **Secondary/Ghost:** `rounded-full`, white/5% background, transition on hover to white/10%.
- **Side Navigation:** Vertical dots (`8px`) using the Primary color at 30% opacity, scaling to 1.5x and 100% opacity when active.
- **Cards:** No borders. Images use `aspect-[3/4]` or `aspect-square`. Content is overlaid using a `gradient-to-t` from `black/90` at the bottom to transparent at the top.
- **Form Inputs:** "Minimalist Signature" style. Only a `border-b-2` underline using `slate-200`. No background, no box. Focus shifts the border color to Primary.

### 6. Do's and Don'ts
**Do:**
- Use extreme letter spacing on small, all-caps labels.
- Layer handwritten fonts over bold, sans-serif display fonts for an editorial look.
- Use `grayscale` and `brightness` filters on background images to ensure text legibility.
- Implement custom cursors (e.g., a 12px gold dot) to enhance the bespoke feel.

**Don't:**
- Do not use fully rounded "pill" shapes for primary buttons; keep them sharp/brutalist.
- Do not use "Standard Blue" for links. Use Primary Gold or tonal white.
- Avoid cluttered grids. Allow elements to overlap (e.g., Signature text overlapping Display headers).
- Never use a solid black (`#000000`) background; always use the warm Charcoal or Obsidian tones.