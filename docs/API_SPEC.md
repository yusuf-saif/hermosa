# REST API Specification & Delta Sync Protocol
## Hermosa Backend API (`v1`)

- **Base URL:** `https://api.hermosajournal.app/api/v1`
- **Authentication:** Bearer Token via Laravel Sanctum (`Authorization: Bearer <token>`)
- **Content-Type:** `application/json`

---

### 1. Authentication & Device Seat Management

#### `POST /auth/register`
Creates a student account and registers the initial device seat (max 3 devices per license).
- **Request:**
```json
{
  "name": "Amina Yusuf",
  "email": "amina.med@example.edu.ng",
  "password": "StrongPassword123!",
  "device": {
    "device_uuid": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
    "device_name": "iPhone 14 - Safari PWA",
    "platform": "ios"
  }
}
```
- **Response (`201 Created`):**
```json
{
  "token": "1|laravel_sanctum_plain_text_token",
  "user": {
    "id": "usr_01J9X8...",
    "name": "Amina Yusuf",
    "email": "amina.med@example.edu.ng",
    "license_status": "inactive"
  }
}
```

#### `POST /auth/login`
Authenticates user and checks device seat limit (3 active devices). Returns `403 DEVICE_LIMIT_REACHED` with active device list if 3 seats are occupied.

#### `DELETE /auth/devices/{device_uuid}`
Revokes an old device seat so the student can activate a new phone.

---

### 2. Licensing & Physical Voucher Redemption

#### `POST /license/redeem-voucher`
Validates and consumes a single-use scratch code printed inside a physical Hermosa Journal.
- **Request:**
```json
{
  "voucher_code": "HRM-8492-KLPQ"
}
```
- **Response (`200 OK`):**
```json
{
  "license_status": "active",
  "activation_source": "physical_voucher",
  "activated_at": "2026-12-13T17:00:00Z"
}
```
- **Error (`422 Unprocessable Entity`):** `VOUCHER_INVALID_OR_REDEEMED`

---

### 3. Delta Backup & Synchronization

#### `POST /sync/delta`
Pushes dirty encrypted case backups from the PWA and pulls remote changes from other linked devices.
- **Request:**
```json
{
  "device_uuid": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "last_pulled_at": 1797177000000,
  "profile_patch": {
    "owner_display_name": "Amina Yusuf",
    "institution": "University of Maiduguri",
    "cover_theme": "future_doctor",
    "paper_style": "dotted",
    "updated_at": 1797180600000
  },
  "cases": [
    {
      "id": "case_550e8400-e29b-41d4-a716-446655440000",
      "rotation_tag": "Internal Medicine",
      "encounter_date": "2026-12-13",
      "is_signed_off": true,
      "is_deleted": false,
      "encrypted_payload": "base64_aes_gcm_ciphertext...",
      "iv": "base64_12byte_nonce...",
      "updated_at": 1797180600000
    }
  ]
}
```
- **Response (`200 OK`):**
```json
{
  "server_timestamp": 1797180605120,
  "accepted_case_ids": [
    "case_550e8400-e29b-41d4-a716-446655440000"
  ],
  "remote_cases": [],
  "remote_profile": null
}
```

---

### 4. Template & Mnemonic Manifest

#### `GET /templates/manifest`
Checks whether updated clerking templates or new mnemonic reference cards are available.
- **Response (`200 OK`):**
```json
{
  "template_version": "1.0.0",
  "mnemonics_version": "1.0.0",
  "download_url": "https://api.hermosajournal.app/api/v1/templates/bundle/1.0.0"
}
```
