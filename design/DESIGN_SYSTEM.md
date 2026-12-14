# Hermosa Design System & Aesthetic Specification
## Translating the Physical Journal into a Digital Editorial PWA

---

### 1. Brand Philosophy
As stated in the physical journal's welcome note: *"Learning should not only be efficient but also aesthetically pleasing."* Hermosa Digital avoids sterile, cluttered hospital software tropes in favor of **warm editorial minimalism**, crisp typography, subtle paper textures, and high-contrast readability under bright ward lights or night-call shifts.

---

### 2. Color Tokens & Cover Edition Themes

#### Base Paper & Ink Tokens
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--bg-paper` | `#FAF9F6` | Primary journal canvas background (warm off-white paper) |
| `--bg-surface` | `#FFFFFF` | Elevated cards (Biodata card, Summary card, Mnemonic drawer) |
| `--ink-primary` | `#111315` | Primary clinical notes & headers (high contrast) |
| `--ink-secondary` | `#525866` | Field labels, timestamps, metadata |
| `--border-hairline` | `#E4E6EB` | Subtle editorial dividers & dotted grid markers |
| `--status-verified` | `#0F766E` | Supervisor sign-off seal & synced badge |
| `--status-alert` | `#B91C1C` | GCS <= 8 coma alert & tamper warning |

#### Selectable Cover Edition Themes (From Physical Book Editions)
1. **Doctor Loading (`doctor_loading`):**
   - Primary Accent: `#18181B` (Obsidian Ink)
   - Secondary Accent: `#38BDF8` (Clinical Sky Pulse)
   - Motif: Minimalist dark monochrome cover card with progress bar indicator.
2. **Future Doctor (`future_doctor`):**
   - Primary Accent: `#0F172A` (Deep Academic Navy)
   - Secondary Accent: `#C59B27` (Warm Foil Gold)
   - Motif: Classic calligraphic script title paired with crisp editorial borders.
3. **Wave (`wave`):**
   - Primary Accent: `#0C4A6E` (Oceanic Teal-Blue)
   - Secondary Accent: `#7DD3FC` (Soft Wave Highlight)
   - Motif: Fluid continuous-line wave illustration on the journal home cover.

---

### 3. Typography System
- **Editorial Script Accent:** `'Cormorant Garamond'` / `'Playfair Display'` (italic) — echoes the calligraphic *"Journal belongs to"*, *"Welcome"*, and *"Mnemonic boxes"* headers from the print book.
- **UI & Clinical Body:** `'Inter'` or `'Plus Jakarta Sans'` — clean, unambiguous letterforms (`1`, `l`, `I`, `0`, `O` clearly distinguishable for drug dosages and lab values).
- **Monospace Metadata:** `'JetBrains Mono'` — used for timestamps, GCS scores, and `SHA-256` verification hashes.

---

### 4. Paper Canvas Modes
Students can toggle the writing surface of the **Extended Clerking Canvas**:
- **Dotted Grid (`dotted`):** Subtle `1.5px` `#D1D5DB` dots spaced at `24px` intervals (faithful to pages 6–7 of the print journal).
- **Ruled Lines (`ruled`):** Classic `28px` horizontal lines.
- **Clean Paper (`plain`):** Distraction-free warm off-white surface.
