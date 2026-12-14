# Hermosa — Digital Clinical Clerking Journal (PWA)
### Repository Documentation & Architecture Bundle (`v1.0.0`)

Welcome to the official engineering, architecture, database, and design specification repository bundle for **Hermosa Digital** — an offline-first Progressive Web App (PWA) translating the physical Hermosa Clinical Clerking Journal into a fast, aesthetic bedside tool for medical students and supervising clinicians.

---

## Directory Structure

```text
hermosa-docs-bundle/
├── README.md                          # Overview, quickstart & repository map
├── docs/
│   ├── PRD.md                         # Product Requirements Document (v1.0)
│   ├── TRD.md                         # Technical Requirements Document & Architecture
│   ├── API_SPEC.md                    # RESTful API Specification & Delta Sync Protocol
│   └── SECURITY_AND_GOVERNANCE.md     # Clinical Privacy (NDPA/HIPAA), Encryption & Tamper Proofing
├── schemas/
│   ├── db_schema.sql                  # Relational Backend Database Schema (PostgreSQL / MySQL)
│   ├── indexeddb_schema.ts            # Local-First Client Schema (Dexie.js / TypeScript)
│   └── clerking_template.schema.json  # JSON Schema & Seed Data for Clerking Forms & Mnemonics
└── design/
    ├── DESIGN_SYSTEM.md               # Visual Identity, Cover Themes, Typography & Component Specs
    └── WIREFRAMES_AND_FLOWS.md        # ASCII Screen Wireframes, User Journeys & UX States
```

---

## Core Architectural Pillars

1. **Local-First & Zero-Signal Ready:** All reads/writes occur instantaneously against client-side **IndexedDB** (`Dexie.js`) with a `500ms` debounced auto-save loop. Service Workers (`Workbox`) cache the entire App Shell, fonts, cover artwork, and clinical mnemonics (`Cache-First`).
2. **Faithful to the Hermosa Print Journal:** Preserves the physical book's exact structure—Ownership Frontispiece, Editorial Welcome, Mnemonic Reference Boxes (`SOCRATES`, `AMPLE`, `ABCDE`, `GCS`, `TINCABED`, `DEADLY DOZEN`), Structured Biodata Header, Extended Clerking Canvas, and Ward-Round Summary Block.
3. **End-to-End Clinical Privacy:** Built-in de-identification prompts, configurable 4-digit PIN / WebAuthn biometric lock, and client-side `AES-GCM-256` payload encryption before delta backups leave the device.
4. **Tamper-Evident Supervisor Sign-Offs:** In-person registrar/consultant review mode captures HTML5 canvas signatures paired with a `SHA-256` payload digest.
5. **Off-Main-Thread PDF Generation:** `pdfmake` inside a dedicated Web Worker compiles single cases or consolidated rotation logbooks into print-ready Hermosa PDFs without blocking the mobile UI.
