# Security, Clinical Privacy & Governance Specification
## Hermosa Digital Clerking Journal

---

### 1. Clinical Data De-Identification Policy (NDPA / HIPAA Alignment)
Because Hermosa is a student learning logbook stored on personal mobile devices, preventing the storage of Directly Identifiable Patient Information (PII/PHI) is a primary architectural safeguard:
- **UI Guardrails:** The Biodata card displays a persistent clinical privacy banner: *"Use patient initials and ward/bed tags only (e.g., 'A.B. — Male Medical Ward Bed 4'). Do not record full names, phone numbers, or street addresses."*
- **Heuristic Warning:** If a user enters a 10–11 digit phone pattern or multi-word full name in the identifier field, a non-blocking inline reminder prompts them to anonymize the entry.

### 2. Zero-Knowledge Cloud Backup Encryption
- **Key Derivation:** On account setup, the client derives a 256-bit AES-GCM Backup Key using `PBKDF2` (600,000 iterations, `SHA-256`) from a user-chosen **Journal Backup Passphrase** (or recovery key stored in their device keychain).
- **Client-Side Encryption:** Before `POST /sync/delta` transmits any case record, the clinical fields (`patient_biodata`, `presenting_complaint`, `history_presenting_complaint`, `canvas_body_markdown`, `summary_presentation`, and `signoff` signature blob) are serialized and encrypted locally using `SubtleCrypto.encrypt({ name: 'AES-GCM', iv })`.
- **Server Blindness:** The backend PostgreSQL database stores only opaque `encrypted_payload` ciphertext, non-sensitive indexing metadata (`rotation_tag`, `encounter_date`, `is_signed_off`, `updated_at`), and user account/license state.

### 3. On-Device Access Lock
- **App Resume Lock:** When enabled (recommended during onboarding), switching away from Hermosa for `> 60 seconds` blurs the viewport and triggers a local **4-digit PIN** or **WebAuthn Biometric** prompt before revealing clinical notes.
- **PIN Storage:** The 4-digit PIN is salted and hashed with `SHA-256` locally in IndexedDB; it is never transmitted over the network.

### 4. Tamper-Evident Supervisor Verification
- At the moment a supervising doctor signs a case:
  1. All clinical content fields are normalized into a deterministic JSON string.
  2. A `SHA-256` digest (`tamper_hash`) is computed and stored inside the signed `SupervisorSignoff` object.
  3. On view or PDF export, Hermosa recomputes the `SHA-256` hash of the current case content. If it matches `tamper_hash`, a **"Verified Clinical Sign-Off"** badge renders on screen and in the exported PDF.
