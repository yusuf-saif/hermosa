# Product Requirements Document (PRD)
## Hermosa — Digital Clinical Clerking Journal (PWA)

- **Version:** 1.0.0
- **Status:** Approved for Engineering
- **Target Platforms:** iOS Safari, Android Chrome/Edge, Desktop Modern Browsers (PWA)

---

### 1. Product Vision
Translate the physical **Hermosa Clerking Journal** into an aesthetic, lightning-fast, offline-first Progressive Web App that preserves the structured flow and calm editorial feel of the print edition while adding instant mnemonic lookup, zero-loss auto-save, in-person supervisor sign-offs, and print-ready PDF logbook exports.

### 2. Strategic Goals & Non-Goals
#### Goals
- **100% Offline Ward Capability:** Cold start `< 300ms` in Airplane Mode; full clerking, mnemonic lookup, and PDF generation with zero connectivity.
- **Faithful Analog Translation:** Mirror the print journal's exact fields (`Name/Identifier`, `Age`, `Sex`, `Tribe`, `Religion`, `Occupation`, `Marital Status`, `Address`, `Presenting Complaint`, `History of Presenting Complaint`, `Date`, `Time`, `Extended Notes`, `Summary`).
- **Aesthetic Continuity:** Support Hermosa's signature cover editions (*Doctor Loading*, *Future Doctor*, *Wave*) and customizable paper styles (Pure White, Ruled, Dotted Grid).
- **One-Time Licensing & Print Bundling:** Support direct web license activation and single-use physical book scratch-code voucher redemption.

#### Non-Goals (MVP)
- Replacing hospital Electronic Health Records (EHRs).
- Storing unencrypted identifiable patient records in the cloud.
- Separate remote consultant/doctor web portals (supervisors sign off in person on the student's device).

### 3. User Personas
1. **Clinical Medical Student ("Future Doctor"):** Clerks patients on ward rounds, checks mnemonics rapidly, summarizes cases for morning presentation, and compiles end-of-rotation PDF logbooks.
2. **Supervising Doctor / Registrar / Consultant:** Reviews a student's clerked case directly on the student's device during ward rounds and signs off digitally.

### 4. Core Functional Requirements
- **4.1 Onboarding & Personalization:** Digital ownership page (*"This Journal belongs to..."*), welcome letter, cover series selector (*Doctor Loading*, *Future Doctor*, *Wave*), and 4-digit PIN / WebAuthn biometric lock.
- **4.2 Interactive Mnemonic Drawer:** Persistent floating drawer housing `SOCRATES`, `AMPLE`, `ABCDE`, interactive `GCS` tap-to-calculate scorer (`E1–4`, `V1–5`, `M1–6` with `<= 8` coma alert), `TINCABED`, and `DEADLY DOZEN`.
- **4.3 Patient Clerking Editor:** Structured biodata & encounter header (with de-identification prompt), debounced auto-saving long-form markdown/rich canvas with quick-insert clinical subheadings (`PMHx`, `DHx`, `FH/SH`, `ROS`, `Physical Exam`, `Investigations`, `Differentials`, `Plan`), paper style toggle, and a dedicated **Summary** block.
- **4.4 In-Person Supervisor Sign-Off:** Read-only Review Mode, HTML5 signature pad, supervisor name/rank capture, and `SHA-256` tamper-evident payload hashing.
- **4.5 Offline Search & PDF Export:** Instant offline filtering by identifier, complaint, date, rotation tag, or sign-off status; Web Worker PDF compilation for single cases and multi-case rotation logbooks.
- **4.6 Licensing & Vouchers:** Single-use voucher redemption code flow and up to 3 active devices per paid account.
