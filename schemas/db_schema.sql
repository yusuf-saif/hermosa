-- ============================================================================
-- Hermosa Digital Clerking Journal (PWA) — Backend Relational Database Schema
-- Target: PostgreSQL 16+ (compatible with MySQL 8.0+ with minor UUID tweaks)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    institution VARCHAR(200) NULL,
    graduation_year SMALLINT NULL,
    cover_theme VARCHAR(50) NOT NULL DEFAULT 'doctor_loading', -- 'doctor_loading' | 'future_doctor' | 'wave'
    paper_style VARCHAR(30) NOT NULL DEFAULT 'dotted',         -- 'plain' | 'ruled' | 'dotted'
    profile_updated_at BIGINT NOT NULL DEFAULT 0,              -- Client UTC epoch ms
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Licenses Table (One-Time Purchase or Physical Voucher Activation)
CREATE TABLE licenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL DEFAULT 'inactive',            -- 'inactive' | 'active' | 'revoked'
    activation_source VARCHAR(40) NULL,                        -- 'physical_voucher' | 'paystack' | 'flutterwave' | 'manual'
    payment_reference VARCHAR(120) NULL UNIQUE,
    max_devices SMALLINT NOT NULL DEFAULT 3,
    activated_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Physical Book Vouchers Table (Scratch-Code Inserts)
CREATE TABLE vouchers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    batch_code VARCHAR(50) NOT NULL,                           -- e.g., 'PRINT-BATCH-2026-A'
    code_hash VARCHAR(64) NOT NULL UNIQUE,                     -- SHA-256 hash of normalized voucher code
    code_hint VARCHAR(12) NOT NULL,                            -- Masked hint e.g. 'HRM-****-KLPQ'
    is_redeemed BOOLEAN NOT NULL DEFAULT FALSE,
    redeemed_by_user_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
    redeemed_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_vouchers_batch_redeemed ON vouchers(batch_code, is_redeemed);

-- 4. Registered User Devices (Fair-Use Seat Enforcement)
CREATE TABLE user_devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    device_uuid VARCHAR(64) NOT NULL,
    device_name VARCHAR(150) NOT NULL,
    platform VARCHAR(40) NOT NULL,                             -- 'ios' | 'android' | 'desktop'
    last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    revoked_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, device_uuid)
);

CREATE INDEX idx_user_devices_active ON user_devices(user_id) WHERE revoked_at IS NULL;

-- 5. Encrypted Case Backups (Zero-Knowledge Delta Sync Store)
CREATE TABLE encrypted_case_backups (
    id UUID PRIMARY KEY,                                       -- Matches client-generated UUIDv4
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rotation_tag VARCHAR(80) NOT NULL DEFAULT 'General',
    encounter_date DATE NOT NULL,
    is_signed_off BOOLEAN NOT NULL DEFAULT FALSE,
    is_deleted BOOLEAN NOT NULL DEFAULT FALSE,                 -- Soft delete tombstone for multi-device sync
    encrypted_payload TEXT NOT NULL,                           -- AES-GCM-256 Base64 ciphertext
    iv VARCHAR(64) NOT NULL,                                   -- Base64 96-bit initialization vector
    client_updated_at BIGINT NOT NULL,                         -- UTC epoch ms for LWW conflict resolution
    server_received_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_case_backups_user_sync ON encrypted_case_backups(user_id, client_updated_at);
CREATE INDEX idx_case_backups_user_rotation ON encrypted_case_backups(user_id, rotation_tag);

-- 6. Clerking Templates & Reference Versions
CREATE TABLE template_releases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    version VARCHAR(20) NOT NULL UNIQUE,
    schema_json JSONB NOT NULL,
    mnemonics_json JSONB NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Security & Audit Logs
CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID NULL REFERENCES users(id) ON DELETE SET NULL,
    device_uuid VARCHAR(64) NULL,
    event_type VARCHAR(80) NOT NULL,                           -- 'voucher_redeemed' | 'device_revoked' | 'sync_push'
    metadata JSONB NULL,
    ip_address INET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
