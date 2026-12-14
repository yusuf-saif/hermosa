# Screen Wireframes & User Interaction Flows
## Hermosa Digital Clerking Journal (PWA)

---

### 1. Journal Home & Cover Frontispiece (`/` Route)
```text
+-------------------------------------------------------+
|  [Hermosa Logomark]         [Sync: ● Online] [Lock]   |
+-------------------------------------------------------+
|  +-------------------------------------------------+  |
|  |         [ Selected Cover Theme Artwork ]        |  |
|  |                                                 |  |
|  |            This Journal belongs to              |  |
|  |       [  Amina Yusuf — 500L Clinicals  ]        |  |
|  +-------------------------------------------------+  |
|                                                       |
|  [ Search cases by initials, complaint, ward...   ]   |
|  [ All ] [ Medicine ] [ Surgery ] [ Peds ] [ O&G ]    |
|                                                       |
|  RECENT CLERKED CASES                                 |
|  +-------------------------------------------------+  |
|  | M.A. (42M) — Chest Pain             [✓ Signed]  |  |
|  | Internal Medicine • 13 Dec 2026 • 09:15         |  |
|  +-------------------------------------------------+  |
|  | K.O. (28F) — Acute Abdomen          [Draft]     |  |
|  | Surgery • 12 Dec 2026 • 16:40                   |  |
|  +-------------------------------------------------+  |
|                                                       |
|        [ + New Clerking ]      [ Mnemonics 📖 ]       |
+-------------------------------------------------------+
```

---

### 2. Patient Clerking Workspace (`/cases/:id` Route)
```text
+-------------------------------------------------------+
|  [< Back]   Saved locally ✓      [Review & Sign Off]  |
+-------------------------------------------------------+
|  ⚠️ Privacy: Use initials & bed tag only (no PII)     |
|                                                       |
|  BIODATA & ENCOUNTER                                  |
|  +------------------------+------------------------+  |
|  | Name/ID: M.A. (Bed 4)  | Date: 2026-12-13       |  |
|  | Age: 42 yrs            | Time: 09:15            |  |
|  | Sex: Male              | Rotation: Medicine     |  |
|  | Tribe: —               | Religion: —            |  |
|  | Occupation: Trader     | Marital: Married       |  |
|  | Address: Maiduguri     |                        |  |
|  +------------------------+------------------------+  |
|                                                       |
|  PRESENTING COMPLAIN                                  |
|  [ Central crushing chest pain x 4 hours          ]   |
|                                                       |
|  HISTORY OF PRESENT COMPLAIN                          |
|  [ Started suddenly while walking...              ]   |
|                                                       |
|  EXTENDED CLERKING NOTES          [Paper: Dotted ▾]   |
|  Quick Insert: [+ PMHx] [+ DHx] [+ ROS] [+ Exam]      |
|  +-------------------------------------------------+  |
|  | . . . . . . . . . . . . . . . . . . . . . . . . |  |
|  | ### Physical Examination                        |  |
|  | BP: 150/95 mmHg, PR: 104 bpm...                 |  |
|  | . . . . . . . . . . . . . . . . . . . . . . . . |  |
|  +-------------------------------------------------+  |
|                                                       |
|  SUMMARY (WARD PRESENTATION)                          |
|  +-------------------------------------------------+  |
|  | 42yo male trader presenting with 4h acute...    |  |
|  +-------------------------------------------------+  |
|                                                       |
|  [ Export PDF ]                [ Mnemonic Drawer 📖 ] |
+-------------------------------------------------------+
```

---

### 3. Slide-Over Mnemonic Drawer & Interactive GCS Scorer
```text
+-------------------------------------------------------+
|  CLINICAL MNEMONIC BOXES                        [ X ] |
|  [SOCRATES] [AMPLE] [ABCDE] [GCS] [TINCABED] [CHEST]  |
+-------------------------------------------------------+
|  GLASGOW COMA SCALE (GCS)                             |
|                                                       |
|  Eye Opening (E):        [4] [3] [2] [1]  -> E4       |
|  Verbal Response (V):    [5] [4] [3] [2] [1] -> V5    |
|  Motor Response (M):     [6] [5] [4] [3] [2] [1] -> M6|
|                                                       |
|  +-------------------------------------------------+  |
|  |  TOTAL GCS: 15 / 15  (E4 V5 M6) — Fully Alert   |  |
|  |  [ Insert GCS Score into Active Note ]          |  |
|  +-------------------------------------------------+  |
+-------------------------------------------------------+
```

---

### 4. In-Person Supervisor Sign-Off Modal
```text
+-------------------------------------------------------+
|  SUPERVISOR REVIEW & SIGN-OFF                   [ X ] |
+-------------------------------------------------------+
|  Case: M.A. (42M) — Chest Pain (13 Dec 2026)          |
|  Summary Preview:                                     |
|  "42yo male trader presenting with 4h acute..."       |
|                                                       |
|  Supervisor Name: [ Dr. Ibrahim Musa              ]   |
|  Rank / Role:     [ Senior Registrar ▾            ]   |
|                                                       |
|  Draw Signature Below:                                |
|  +-------------------------------------------------+  |
|  |                  /\/\___/\                     |  |
|  +-------------------------------------------------+  |
|  [ Clear ]                                            |
|                                                       |
|  🔒 Locks case with SHA-256 tamper-evident hash       |
|  [ Confirm & Sign Off Case ]                          |
+-------------------------------------------------------+
```
