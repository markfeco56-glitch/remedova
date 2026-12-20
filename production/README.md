# REMEDOVA — International Corporate Video Series Production Bible

## 1. Technical Production Capabilities & Transparency Notice

This production package provides **agency-grade pre-production, screenwriting, cinematography direction, brand motion specifications, and timecode-synchronized English & Arabic WebVTT subtitles** for REMEDOVA's 6-video corporate campaign.

### What Is Delivered Directly Here
- Complete B2B agency scripts (Professional International English) for all 6 videos across three formats each:
  - **16:9 Master Cut** (Website, YouTube, Executive Presentations — 75s to 105s)
  - **9:16 Vertical Cut** (Instagram Reels, TikTok, YouTube Shorts — 45s to 60s)
  - **20–30s Promotional Cutdown** (Paid Social, LinkedIn Ads, Event Loop)
- Idiomatic, medically accurate **Arabic subtitle translations** synchronized to exact timecodes (`.vtt` files in `/production/subtitles/`).
- Shot-by-shot storyboards detailing duration, location, real actor casting, blocking, camera movement, lens/lighting, LUT grading, music cues, and SFX.
- Brand integration guidelines mapped directly to REMEDOVA's existing visual identity in this repository.

### What Cannot Be Generated Directly in This Environment
- **Finished `.mp4` live-action video files** featuring real human actors, synchronized on-camera speech, authentic medical environments, and cinema-grade lighting/grading cannot be directly rendered inside this text/code environment.
- **Required Production Pipeline to Finalize `.mp4` Masters:**
  1. **Live-Action Principal Photography (Recommended for Flagship Corporate Quality):** Film crew (Cinema camera e.g., ARRI Alexa Mini LF / Sony FX6, cinema primes, DJI Inspire 3 drone), real medical/hospitality/industrial actors on permitted locations, studio English VO recording, DaVinci Resolve color grading, and After Effects motion graphics + subtitle burn-in.
  2. **Hybrid AI + Studio Pipeline (If Producing Rapid Digital Pre-Visualizations):** Generate realistic human b-roll sequences with an external video model (e.g., Veo / Gemini Interactions API `gemini-omni-1.2-flash`), record studio English VO (`gemini-3.8-flash-lite-tts` or human talent), assemble in Premiere Pro / DaVinci Resolve / FFmpeg, and attach the `.vtt` subtitle tracks in `/production/subtitles/`.

---

## 2. REMEDOVA Brand Identity & Motion Graphics Specifications

Derived directly from the REMEDOVA web codebase (`/css/styles.css`, `/assets/logo/`):

- **Brand Assets:**
  - Full Emblem + Wordmark: `/assets/logo/remedova-logo.webp`
  - Icon Mark (for corner bug & lower-thirds): `/assets/logo/remedova-mark.webp`
- **Official Color Palette:**
  - Deep Navy (Primary Backdrop): `#06162B` / `#0A2240`
  - Medical Blue (Accent / Lower-Third Rule): `#0077B6`
  - Teal-Cyan Accent (Telemetry & Highlights): `#16A6A1` / `#0096C7`
  - Crisp White (Typography & Surfaces): `#FFFFFF`
  - Slate Neutral (Secondary Subtitles / Metadata): `#CBD5E1`
- **Typography:**
  - Wordmark Display: `Cinzel` (All caps, `0.14em` tracking)
  - English UI & Lower-Thirds: `Segoe UI` / Inter / Helvetica Neue (Regular & SemiBold)
  - Arabic Subtitles: `IBM Plex Sans Arabic` / `Tahoma` / `Segoe UI` (SemiBold, `dir="rtl"`)

### Animated Logo Intro (00:00–00:03)
- Deep navy (`#06162B`) atmospheric frame with subtle volumetric light sweep.
- The 3D metallic REMEDOVA emblem (`/assets/logo/remedova-logo.webp`) emerges via a smooth 18° Y-axis ease-out turn (no cheesy flash transitions), accompanied by a single delicate `#16A6A1` ECG pulse trace that dissolves cleanly into the first live-action frame.

### Lower-Third Design
- Minimalist architectural bar positioned in the **Title-Safe Zone** (bottom-left for 16:9; lower-middle above platform UI chrome for 9:16).
- Left vertical accent line (`3px`, `#16A6A1`), dark translucent backing (`rgba(6, 22, 43, 0.82)`, `backdrop-filter: blur(8px)`).
- Line 1 (White, 700 weight): Speaker / Location / Division Name (e.g., *Dr. Kareem Mansour — Medical Operations Director*).
- Line 2 (`#7DD3FC`, 500 weight): Role / Sector descriptor.

### Subtitle Styling (Synchronized Arabic Throughout)
- **Language:** Modern Standard Arabic (MSA), idiomatic broadcast register — communicating clinical and corporate meaning naturally, never word-for-word literal translation.
- **Appearance:** Pure White (`#FFFFFF`), 16:9 ~42px at 1080p (9:16 ~52px), subtle dark pill/backdrop (`rgba(6, 22, 43, 0.78)`), 12px horizontal padding, `6px` border radius, `dir="rtl"`.
- **Safe Margins:**
  - 16:9 Horizontal: 90px bottom margin, 120px left/right margins.
  - 9:16 Vertical: 340px bottom margin (clears Instagram Reels / TikTok / YouTube Shorts captions and action buttons), 80px side margins.

### Closing End-Slate (Final 5–7 Seconds)
- Clean transition to `#06162B` navy gradient backdrop.
- Centered REMEDOVA logo lockup + tagline (*REMEDOVA — Integrated Medical Services*).
- Placeholder Contact & CTA Block:
  - Website: `[WEBSITE_URL]` (e.g., `remedova.example/request`)
  - Corporate Desk: `[COMPANY_EMAIL]`
  - 24/7 Operations Line: `[CONTACT_PHONE]`
- *Compliance Guardrail:* Do **not** display invented ISO badges, accreditation seals, partner logos, or unverified statistics on the end-slate.

---

## 3. Master Casting, Cinematography & Audio Guidelines

### Casting (Realistic Human Talent Only)
- Diverse, authentic international cast aged 26–58 with natural skin texture, genuine posture, and unforced micro-expressions.
- Medical staff wear crisp, properly fitted scrubs, embroidered white lab coats with subtle REMEDOVA chest mark, or high-visibility HSE medical vests (never costume-looking stethoscopes or props).
- Industrial engineers, hotel staff, athletes, and patients look natural in their working environments—never theatrical or over-rehearsed.

### Cinematography & Color Grade
- **Cameras & Lenses:** Full-frame cinema sensor (24fps for cinematic filmic cadence; 48/60fps selectively for smooth slow-motion sports/emergency b-roll), 35mm, 50mm, and 85mm anamorphic or spherical prime lenses (T2.0–T2.8 shallow depth of field), Steadicam/gimbal tracking, and licensed aerial drone establishing shots.
- **Color Palette & Grade:** Clean international healthcare commercial grade—natural, warm, trustworthy skin tones contrasted against cool architectural blues, crisp whites, and subtle teal accents. Avoid harsh sci-fi cyan tints or crushed blacks.
- **Audio & Music:**
  - **Voice-Over:** Warm, authoritative, calm mid-range international English voice artist (neutral transatlantic/international accent), recorded dry in an acoustically treated booth.
  - **Music Bed:** Modern corporate cinematic score—warm felt piano, muted string ostinato, subtle pulse percussion at `-22 LUFS` underneath VO, ducked cleanly whenever on-camera dialogue occurs.
  - **Natural Sound Design (SFX):** Subtle ambient stadium crowd, crisp hospital corridor atmosphere, gentle coastal breeze, radio dispatch click, industrial site ambient bed—always grounded and understated.
