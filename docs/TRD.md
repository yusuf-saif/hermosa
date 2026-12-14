# Technical Requirements Document (TRD)
## Hermosa — Digital Clinical Clerking Journal (PWA)

- **Document Version:** 1.0.0
- **Architecture Style:** Local-First Offline PWA + Stateless REST Delta-Sync Backend

---

### 1. System Architecture Overview

```text
+-----------------------------------------------------------------------------------+
|                                CLIENT PWA RUNTIME                                 |
|                                                                                   |
|  +----------------------------------+      +-----------------------------------+  |
|  |       UI Layer (React/Vite)      |      |    PDF Web Worker (pdfmake.js)    |  |
|  |   Tailwind CSS + Headless UI     |      |  Off-Main-Thread Logbook Render   |  |
|  +----------------+-----------------+      +-----------------+-----------------+  |
|                   |                                          |                    |
|  +----------------v------------------------------------------v-----------------+  |
|  |              Local-First Database (IndexedDB via Dexie.js)                  |  |
|  |   [profile]     [templates]     [cases]     [signoffs]     [mnemonics]      |  |
|  +-----------------------------------+-----------------------------------------+  |
|                                      |                                            |
|  +-----------------------------------v-----------------------------------------+  |
|  |                Service Worker (Workbox / vite-plugin-pwa)                   |  |
|  |  Cache-First (Shell/Fonts/Covers) | Network-First (Delta Sync / Background) |  |
|  +-----------------------------------+-----------------------------------------+  |
+--------------------------------------|--------------------------------------------+
                                       | HTTPS / TLS 1.3 (AES-GCM Encrypted Payloads)
+--------------------------------------v--------------------------------------------+
|                            STATELESS BACKEND API (LARAVEL)                        |
|                                                                                   |
|  +-----------------------------------------------------------------------------+  |
|  |       /api/v1/auth      |      /api/v1/sync/delta      |   /api/v1/license    |  |
|  +-----------------------------------+-----------------------------------------+  |
|                                      |                                            |
|  +-----------------------------------v-----------------------------------------+  |
|  |                   Relational Database (PostgreSQL / MySQL)                  |  |
|  |     [users]   [devices]   [licenses]   [vouchers]   [encrypted_backups]     |  |
|  +-----------------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------------+
```

### 2. Recommended Technology Stack

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript + Vite | Fast bundle splitting, strict typing for medical schemas, rich PWA ecosystem |
| **Styling & UI** | Tailwind CSS + Radix/Headless UI | Lightweight utility styling, accessible slide-over drawers, custom paper themes |
| **Local Storage** | IndexedDB via `Dexie.js` | Structured indexing, fast offline queries, reactive live hooks (`useLiveQuery`) |
| **Service Worker** | `vite-plugin-pwa` (Workbox) | Automated precaching of app shell, fonts, and cover artwork; background sync queue |
| **PDF Engine** | `pdfmake` inside Web Worker | Keeps mobile UI at 60fps while compiling 30–50 page rotation logbooks |
| **Client Cryptography** | Web Crypto API (`SubtleCrypto`) | Native hardware-accelerated `SHA-256` hashing and `AES-GCM-256` backup encryption |
| **Backend API** | Laravel 11 (PHP 8.3) + Sanctum | Rapid REST API development, token-based device auth, clean queue & webhook support |
| **Primary Database** | PostgreSQL 16 (or MySQL 8.0) | ACID compliance, JSONB support for template versions, reliable indexing |

### 3. Key Technical Workflows

#### 3.1 Auto-Save & Persistence Pipeline
1. Student types into any field (`biodata`, `presenting_complaint`, `canvas_body_markdown`, `summary_presentation`).
2. React state updates immediately in memory (`0ms` UI lag).
3. A `500ms` debounced persistence hook writes the updated `ClerkingCase` object to IndexedDB (`cases` table), sets `sync_state = 'dirty'`, and bumps `updated_at` (UTC epoch ms).
4. On `visibilitychange` (app backgrounded) or `beforeunload`, any pending debounce timer flushes synchronously.

#### 3.2 Service Worker Caching Strategy
- **Precache (`Cache-First`):** `index.html`, JS/CSS chunks, variable fonts, Hermosa SVG logomarks, cover thumbnails (`doctor-loading`, `future-doctor`, `wave`), and `mnemonics.seed.json`.
- **Runtime API (`Network-Only` with Offline Queue):** `/api/v1/sync/delta` never serves stale HTTP responses; instead, failed offline mutations remain safely in IndexedDB (`sync_state = 'dirty'`) until `navigator.onLine` triggers a sync cycle or the user taps **"Sync Now"** (essential for iOS Safari where Background Sync API is restricted).

#### 3.3 Delta Sync & Conflict Resolution
- Client sends `last_pulled_at` timestamp and an array of `dirty_records` (encrypted blobs + metadata).
- Server applies **Last-Write-Wins (LWW)** per record UUID based on client `updated_at` timestamp (with server clock-skew guard) and returns any newer records modified on another linked device since `last_pulled_at`.

#### 3.4 In-Person Sign-Off & Tamper Detection
1. Student taps **"Review & Sign Off"**, locking form inputs.
2. Client computes canonical string:
   `canonical = JSON.stringify({ biodata, pc, hpc, canvas_body_markdown, summary_presentation })`
3. `tamper_hash = await crypto.subtle.digest('SHA-256', encoder.encode(canonical))`
4. Supervisor draws signature on `<canvas>` (exported as compressed PNG/SVG data URL), enters name and rank, and confirms.
5. Any subsequent unlock/edit recalculates the digest; if `current_hash !== signoff.tamper_hash`, the UI displays a **"Modified After Sign-Off"** warning badge and invalidates the verification seal.

### 4. Performance & Reliability Budgets
- **Cold Launch (Offline):** `< 300ms` Time to Interactive (TTI) on mid-tier Android devices.
- **Total Precache Size:** `< 3.5 MB` (optimized WebP covers + subsetted fonts).
- **Local Search Latency:** `< 25ms` across 500 stored patient cases in IndexedDB.
- **PDF Export (30 cases):** `< 2.5 seconds` inside Web Worker with zero main-thread frame drops.
