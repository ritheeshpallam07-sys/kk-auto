-- Kk_Auto Relational PostgreSQL Schema (Fixed-Route 3-Role Auto Fare & Split Payment Architecture)

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  mobile VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'customer',
  terms_version VARCHAR(50),
  terms_accepted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS terms_version VARCHAR(50);
ALTER TABLE users ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMP WITH TIME ZONE;
CREATE TABLE IF NOT EXISTS email_verifications (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  mobile VARCHAR(50) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'customer',
  otp VARCHAR(6) NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS drivers (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  auto_number VARCHAR(50) NOT NULL,
  auto_model VARCHAR(100) NOT NULL DEFAULT 'Bajaj Compact 4S',
  license_number VARCHAR(100) NOT NULL DEFAULT 'DL-AUTO-2024-8899',
  availability_status VARCHAR(50) NOT NULL DEFAULT 'available',
  approval_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  payout_upi VARCHAR(100),
  cashfree_vendor_id VARCHAR(100),
  payout_bank_account VARCHAR(100),
  payout_ifsc VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS driver_push_subscriptions (
  id SERIAL PRIMARY KEY,
  driver_id INTEGER NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS fare_routes (
  id SERIAL PRIMARY KEY,
  from_location VARCHAR(100) NOT NULL,
  to_location VARCHAR(100) NOT NULL,
  fare DOUBLE PRECISION NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT unique_route UNIQUE (from_location, to_location)
);
-- GPS-based fare zones
CREATE TABLE IF NOT EXISTS fare_areas (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  boundary JSONB NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- Initial GPS fare zones
INSERT INTO fare_areas (name, boundary)
VALUES
(
  'Indiramma Colony',
  '[[78.7950714,13.6573957],[78.7942417,13.6532393],[78.7982757,13.6533366],[78.7983902,13.6574652],[78.7950714,13.6573957]]'
),
(
  'Beedi Colony',
  '[[78.8013199,13.6532114],[78.8015058,13.6547266],[78.7998035,13.654803],[78.7997248,13.6532878],[78.8013199,13.6532114]]'
),
(
  'Cross Road',
  '[[78.8031913,13.6529136],[78.8031127,13.6514123],[78.8039424,13.6513914],[78.8040353,13.6528858],[78.8031913,13.6529136]]'
),
(
  'Bus Stand',
  '[[78.8036255,13.6447949],[78.8039402,13.6470192],[78.8032357,13.6469618],[78.8032142,13.6448071],[78.8036255,13.6447949]]'
),
(
  'Marava',
  '[[78.799982,13.6402189],[78.8003432,13.6400747],[78.8018256,13.6413536],[78.8013428,13.6414701],[78.799982,13.6402189]]'
),
(
  'JNTUA Main Gate',
  '[[78.7851353,13.6510706],[78.7856717,13.6500975],[78.7868805,13.6506257],[78.7863012,13.6514251],[78.7851353,13.6510706]]'
),
(
  'JNTUA Girls Hostel',
  '[[78.7819546,13.6543736],[78.78223,13.6534839],[78.7846439,13.6540052],[78.7843793,13.6549852],[78.7819546,13.6543736]]'
),
(
  'JNTUA Boys Hostel',
  '[[78.7902277,13.6541918],[78.7901455,13.6548173],[78.7892621,13.6545219],[78.7894946,13.6538095],[78.7902277,13.6541918]]'
)
ON CONFLICT (name) DO NOTHING;

-- Fare between two GPS-based fare zones
CREATE TABLE IF NOT EXISTS area_fares (
  id SERIAL PRIMARY KEY,
  pickup_area_id INTEGER NOT NULL REFERENCES fare_areas(id) ON DELETE CASCADE,
  destination_area_id INTEGER NOT NULL REFERENCES fare_areas(id) ON DELETE CASCADE,
  fare DOUBLE PRECISION NOT NULL CHECK (fare >= 0),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT unique_area_fare
    UNIQUE (pickup_area_id, destination_area_id)
);

CREATE INDEX IF NOT EXISTS idx_fare_areas_active
ON fare_areas(is_active);

CREATE INDEX IF NOT EXISTS idx_area_fares_pickup_destination
ON area_fares(pickup_area_id, destination_area_id);

CREATE TABLE IF NOT EXISTS bookings (
  id SERIAL PRIMARY KEY,
  booking_reference VARCHAR(50) UNIQUE NOT NULL,
  customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  driver_id INTEGER REFERENCES drivers(id) ON DELETE SET NULL,
  pickup_address VARCHAR(100) NOT NULL,
  destination_address VARCHAR(100) NOT NULL,
  pickup_area_name VARCHAR(100),
  destination_area_name VARCHAR(100),
  pickup_datetime TIMESTAMP WITH TIME ZONE NOT NULL,
  passengers INTEGER NOT NULL DEFAULT 1,
  estimated_fare DOUBLE PRECISION NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'Searching for Auto',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS platform_settings (
  key VARCHAR(100) PRIMARY KEY,
  value VARCHAR(255) NOT NULL,
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS payments (
  id SERIAL PRIMARY KEY,
  booking_id INTEGER NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  driver_id INTEGER REFERENCES drivers(id) ON DELETE SET NULL,
  total_amount DOUBLE PRECISION NOT NULL,
  driver_amount DOUBLE PRECISION NOT NULL,
  owner_amount DOUBLE PRECISION NOT NULL,
  commission_amount DOUBLE PRECISION NOT NULL,
  payment_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  settlement_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  payment_method VARCHAR(50) NOT NULL DEFAULT 'UPI',
  transaction_reference VARCHAR(100) UNIQUE,
  gateway_order_id VARCHAR(100),
  gateway_payment_id VARCHAR(100),
  settled_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
ALTER TABLE payments
  ADD COLUMN IF NOT EXISTS driver_payment_confirmed_at
  TIMESTAMP WITH TIME ZONE;

ALTER TABLE payments
  ADD COLUMN IF NOT EXISTS driver_payment_confirmed_by
  INTEGER REFERENCES drivers(id);

CREATE TABLE IF NOT EXISTS ratings (
  id SERIAL PRIMARY KEY,
  booking_id INTEGER NOT NULL UNIQUE REFERENCES bookings(id) ON DELETE CASCADE,
  customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  driver_id INTEGER NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- Initial zone-to-zone fares
INSERT INTO area_fares (
  pickup_area_id,
  destination_area_id,
  fare
)
SELECT
  p.id,
  d.id,
  v.fare
FROM (
  VALUES
    ('Indiramma Colony', 'Cross Road', 10),
    ('Cross Road', 'Indiramma Colony', 10),

    ('Indiramma Colony', 'Bus Stand', 10),
    ('Bus Stand', 'Indiramma Colony', 10),

    ('Indiramma Colony', 'Marava', 22),
    ('Marava', 'Indiramma Colony', 22),

    ('JNTUA Main Gate', 'Cross Road', 30),
    ('Cross Road', 'JNTUA Main Gate', 30),

    ('JNTUA Girls Hostel', 'Cross Road', 50),
    ('Cross Road', 'JNTUA Girls Hostel', 50),

    ('JNTUA Girls Hostel', 'Bus Stand', 50),
    ('Bus Stand', 'JNTUA Girls Hostel', 50),

    ('JNTUA Main Gate', 'Bus Stand', 50),
    ('Bus Stand', 'JNTUA Main Gate', 50),

    ('JNTUA Boys Hostel', 'Cross Road', 30),
    ('Cross Road', 'JNTUA Boys Hostel', 30),

    ('JNTUA Boys Hostel', 'Bus Stand', 40),
    ('Bus Stand', 'JNTUA Boys Hostel', 40)
) AS v(pickup_name, destination_name, fare)
JOIN fare_areas p ON p.name = v.pickup_name
JOIN fare_areas d ON d.name = v.destination_name
ON CONFLICT (pickup_area_id, destination_area_id)
DO NOTHING;
-- Idempotent column migrations for existing instances
ALTER TABLE drivers ADD COLUMN IF NOT EXISTS approval_status VARCHAR(50) NOT NULL DEFAULT 'PENDING';
ALTER TABLE drivers ADD COLUMN IF NOT EXISTS payout_upi VARCHAR(100);
ALTER TABLE drivers ADD COLUMN IF NOT EXISTS payout_bank_account VARCHAR(100);
ALTER TABLE drivers ADD COLUMN IF NOT EXISTS payout_ifsc VARCHAR(50);
ALTER TABLE drivers ADD COLUMN IF NOT EXISTS cashfree_vendor_id VARCHAR(100);
ALTER TABLE fare_routes ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT TRUE;

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_mobile ON users(mobile);
CREATE INDEX IF NOT EXISTS idx_bookings_ref ON bookings(booking_reference);
CREATE INDEX IF NOT EXISTS idx_bookings_customer ON bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_bookings_driver ON bookings(driver_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_fare_routes_from_to ON fare_routes(from_location, to_location);
CREATE INDEX IF NOT EXISTS idx_drivers_approval ON drivers(approval_status);
CREATE INDEX IF NOT EXISTS idx_payments_booking ON payments(booking_id);
CREATE INDEX IF NOT EXISTS idx_payments_customer ON payments(customer_id);
CREATE INDEX IF NOT EXISTS idx_payments_driver ON payments(driver_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(payment_status);
CREATE INDEX IF NOT EXISTS idx_payments_settlement ON payments(settlement_status);
CREATE INDEX IF NOT EXISTS idx_driver_push_subscriptions_driver
ON driver_push_subscriptions(driver_id);

-- Car / Outstation Trip Bookings (Separate from 3-wheeler Auto Bookings)
CREATE TABLE IF NOT EXISTS trip_bookings (
  id SERIAL PRIMARY KEY,
  booking_reference VARCHAR(50) UNIQUE NOT NULL,
  customer_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  customer_name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  members INTEGER NOT NULL CHECK (members > 0),
  trip_place TEXT NOT NULL,
  trip_destinations JSONB,
  days INTEGER NOT NULL CHECK (days > 0),
  trip_date VARCHAR(50) NOT NULL,
  pickup_time VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'NEW',
  quoted_price DOUBLE PRECISION,
  customer_confirmed BOOLEAN NOT NULL DEFAULT FALSE,
  customer_confirmed_at TIMESTAMP WITH TIME ZONE,
  payment_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  payment_reference VARCHAR(100),
  payment_method VARCHAR(50),
  payment_confirmed_at TIMESTAMP WITH TIME ZONE,
  payment_confirmed_by_admin_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);



CREATE INDEX IF NOT EXISTS idx_trip_bookings_customer ON trip_bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_trip_bookings_ref ON trip_bookings(booking_reference);
CREATE INDEX IF NOT EXISTS idx_trip_bookings_status ON trip_bookings(status);
CREATE INDEX IF NOT EXISTS idx_trip_bookings_payment ON trip_bookings(payment_status);
ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS pickup_area_name VARCHAR(100);

ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS destination_area_name VARCHAR(100);


-- GPS coordinates for accurate driver navigation
ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS pickup_latitude DOUBLE PRECISION;

ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS pickup_longitude DOUBLE PRECISION;

ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS destination_latitude DOUBLE PRECISION;

ALTER TABLE bookings
ADD COLUMN IF NOT EXISTS destination_longitude DOUBLE PRECISION;
ALTER TABLE email_verifications
  ADD COLUMN IF NOT EXISTS auto_number VARCHAR(50),
  ADD COLUMN IF NOT EXISTS auto_model VARCHAR(100),
  ADD COLUMN IF NOT EXISTS license_number VARCHAR(100),
  ADD COLUMN IF NOT EXISTS payout_upi VARCHAR(100),
  ADD COLUMN IF NOT EXISTS payout_bank_account VARCHAR(100),
  ADD COLUMN IF NOT EXISTS payout_ifsc VARCHAR(50);

-- Account Deletion Requests (Privacy & Legal Compliance Architecture)
CREATE TABLE IF NOT EXISTS account_deletion_requests (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_role VARCHAR(50) NOT NULL,
  user_email VARCHAR(255) NOT NULL,
  user_mobile VARCHAR(50) NOT NULL,
  reason TEXT,
  status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
  requested_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  processed_at TIMESTAMP WITH TIME ZONE,
  admin_notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_deletion_requests_user ON account_deletion_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_deletion_requests_status ON account_deletion_requests(status);

ALTER TABLE users ADD COLUMN IF NOT EXISTS status VARCHAR(50) NOT NULL DEFAULT 'ACTIVE';
ALTER TABLE users ADD COLUMN IF NOT EXISTS deletion_requested_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS password_changed_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE users ADD COLUMN IF NOT EXISTS token_version INTEGER NOT NULL DEFAULT 1;

-- CONF-07: OTP Security, Rate Limiting, and Brute-Force Protection
ALTER TABLE email_verifications
  ADD COLUMN IF NOT EXISTS otp_hash VARCHAR(255),
  ADD COLUMN IF NOT EXISTS attempts INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS last_sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE email_verifications ALTER COLUMN otp DROP NOT NULL;

CREATE TABLE IF NOT EXISTS rate_limits (
  key VARCHAR(255) PRIMARY KEY,
  points INTEGER NOT NULL DEFAULT 1,
  expire_at TIMESTAMP WITH TIME ZONE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_rate_limits_expire ON rate_limits(expire_at);

-- Revoked Tokens (Server-Side JWT Logout & Revocation)
CREATE TABLE IF NOT EXISTS revoked_tokens (
  token_identifier VARCHAR(64) PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  revoked_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_revoked_tokens_expires ON revoked_tokens(expires_at);
CREATE INDEX IF NOT EXISTS idx_revoked_tokens_user ON revoked_tokens(user_id);

-- Admin Activity Audit Logging (Phase 3)
CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id SERIAL PRIMARY KEY,
  admin_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  admin_email VARCHAR(255) NOT NULL,
  action VARCHAR(100) NOT NULL,
  target_type VARCHAR(50),
  target_id VARCHAR(100),
  details_json JSONB,
  client_ip VARCHAR(50),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_admin_id ON admin_audit_logs(admin_id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_action ON admin_audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_target_id ON admin_audit_logs(target_id);
CREATE INDEX IF NOT EXISTS idx_admin_audit_logs_created_at ON admin_audit_logs(created_at);

-- Password Resets (Phase 5 Account Recovery)
CREATE TABLE IF NOT EXISTS password_resets (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash VARCHAR(64) UNIQUE NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  used_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_password_resets_token_hash ON password_resets(token_hash);
CREATE INDEX IF NOT EXISTS idx_password_resets_user_id ON password_resets(user_id);
CREATE INDEX IF NOT EXISTS idx_password_resets_expires_at ON password_resets(expires_at);

-- In-App Support Tickets & Conversations (Phase 1-8)
CREATE TABLE IF NOT EXISTS support_tickets (
  id SERIAL PRIMARY KEY,
  ticket_reference VARCHAR(50) UNIQUE NOT NULL,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_role VARCHAR(50) NOT NULL,
  category VARCHAR(100) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'OPEN',
  priority VARCHAR(50) NOT NULL DEFAULT 'MEDIUM',
  booking_id INTEGER REFERENCES bookings(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_support_tickets_user_id ON support_tickets(user_id);
CREATE INDEX IF NOT EXISTS idx_support_tickets_status ON support_tickets(status);
CREATE INDEX IF NOT EXISTS idx_support_tickets_category ON support_tickets(category);
CREATE INDEX IF NOT EXISTS idx_support_tickets_ref ON support_tickets(ticket_reference);
CREATE INDEX IF NOT EXISTS idx_support_tickets_created_at ON support_tickets(created_at);
CREATE INDEX IF NOT EXISTS idx_support_tickets_updated_at ON support_tickets(updated_at);

CREATE TABLE IF NOT EXISTS support_messages (
  id SERIAL PRIMARY KEY,
  ticket_id INTEGER NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
  sender_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  sender_role VARCHAR(50) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_support_messages_ticket_id ON support_messages(ticket_id);
CREATE INDEX IF NOT EXISTS idx_support_messages_created_at ON support_messages(created_at);

DO $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = CURRENT_SCHEMA()
      AND table_name = 'trip_bookings'
      AND column_name = 'trip_place'
      AND data_type <> 'text'
  ) THEN
    ALTER TABLE trip_bookings
      ALTER COLUMN trip_place TYPE TEXT;
  END IF;
END $$;

ALTER TABLE trip_bookings
  ADD COLUMN IF NOT EXISTS trip_destinations JSONB;

-- Safe idempotent migration for official support email update
UPDATE platform_settings
SET value = 'supportclik2go@gmail.com', updated_at = CURRENT_TIMESTAMP
WHERE key = 'support_email' AND value = 'support@clik2go.in';

-- Location / Zone Aliases for flexible matching
CREATE TABLE IF NOT EXISTS location_aliases (
  id SERIAL PRIMARY KEY,
  location_id INTEGER NOT NULL REFERENCES locations(id) ON DELETE CASCADE,
  alias VARCHAR(150) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT unique_location_alias UNIQUE (location_id, alias)
);

CREATE INDEX IF NOT EXISTS idx_location_aliases_alias ON location_aliases(LOWER(alias));
CREATE INDEX IF NOT EXISTS idx_location_aliases_location_id ON location_aliases(location_id);

-- Coordinates and radius on canonical locations
ALTER TABLE locations
  ADD COLUMN IF NOT EXISTS latitude DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS longitude DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS radius_meters DOUBLE PRECISION DEFAULT 1200;

-- Link fare_routes to canonical location IDs
ALTER TABLE fare_routes
  ADD COLUMN IF NOT EXISTS from_location_id INTEGER REFERENCES locations(id),
  ADD COLUMN IF NOT EXISTS to_location_id INTEGER REFERENCES locations(id);

-- Link fare_areas to canonical location IDs
ALTER TABLE fare_areas
  ADD COLUMN IF NOT EXISTS location_id INTEGER REFERENCES locations(id);

-- Ensure Indiramma Colony is an independent canonical location
INSERT INTO locations (name, latitude, longitude, radius_meters)
VALUES ('Indiramma Colony', 13.6550, 78.7960, 800)
ON CONFLICT (name) DO UPDATE
SET latitude = COALESCE(locations.latitude, EXCLUDED.latitude),
    longitude = COALESCE(locations.longitude, EXCLUDED.longitude),
    radius_meters = COALESCE(locations.radius_meters, EXCLUDED.radius_meters);

-- Remove incorrectly mapped Indiramma Colony alias from Cross
DELETE FROM location_aliases
WHERE LOWER(TRIM(alias)) = 'indiramma colony'
  AND location_id != (SELECT id FROM locations WHERE name = 'Indiramma Colony' LIMIT 1);

-- Map Indiramma Colony to its own canonical zone
INSERT INTO location_aliases (location_id, alias)
SELECT id, 'Indiramma Colony'
FROM locations
WHERE name = 'Indiramma Colony'
ON CONFLICT (location_id, alias) DO NOTHING;

-- Link Indiramma Colony polygon in fare_areas to its canonical location
UPDATE fare_areas
SET location_id = l.id
FROM locations l
WHERE LOWER(TRIM(fare_areas.name)) = 'indiramma colony'
  AND LOWER(TRIM(l.name)) = 'indiramma colony';

-- ==============================================================================
-- Hybrid Fare System & 8 Separate Canonical Fare Zones Migration (Phase 10)
-- ==============================================================================

-- 1. Default automatic fare settings in platform_settings
INSERT INTO platform_settings (key, value, description, updated_at)
VALUES
  ('auto_fare_enabled', 'true', 'Enable or disable automatic distance-based fare calculation when no fixed route exists', CURRENT_TIMESTAMP),
  ('auto_fare_base', '10.0', 'Base fare in INR for automatic distance-based calculation', CURRENT_TIMESTAMP),
  ('auto_fare_per_km', '15.0', 'Per-kilometre rate in INR for automatic distance-based calculation', CURRENT_TIMESTAMP),
  ('auto_fare_max_distance_km', '15.0', 'Maximum allowed road distance in kilometers for automatic fare calculation', CURRENT_TIMESTAMP),
  ('auto_fare_rounding_increment', '10.0', 'Rounding increment in INR (nearest multiple) for automatic fare calculation', CURRENT_TIMESTAMP)
ON CONFLICT (key) DO NOTHING;

-- 2. Preserve and ensure all 8 original separate zones in locations
INSERT INTO locations (name, latitude, longitude, radius_meters)
VALUES
  ('Indiramma Colony', 13.6550, 78.7960, 800),
  ('Beedi Colony', 13.6540, 78.8006, 600),
  ('Cross', 13.6525, 78.8035, 900),
  ('Bus Stand', 13.6455, 78.8035, 1000),
  ('Marava', 13.6408, 78.8010, 1000),
  ('JNTUA Main Gate', 13.6508, 78.7860, 800),
  ('JNTUA Girls Hostel', 13.6542, 78.7833, 800),
  ('JNTUA Boys Hostel', 13.6543, 78.7897, 800),
  ('JNTUA', 13.6508, 78.7860, 1200)
ON CONFLICT (name) DO UPDATE
SET latitude = COALESCE(locations.latitude, EXCLUDED.latitude),
    longitude = COALESCE(locations.longitude, EXCLUDED.longitude),
    radius_meters = COALESCE(locations.radius_meters, EXCLUDED.radius_meters);

-- Merge any legacy 'Cross Road' in locations into 'Cross'
DELETE FROM locations WHERE name = 'Cross Road';

-- 3. Remove JNTUA Main Gate, Girls Hostel, Boys Hostel aliases from generic JNTUA
DELETE FROM location_aliases
WHERE LOWER(TRIM(alias)) IN (
  'jntua main gate', 'jntu main gate', 'jntua gate', 'jntua arch',
  'jntua girls hostel', 'girls hostel jntua', 'jntua women hostel', 'jntu girls hostel',
  'jntua boys hostel', 'boys hostel jntua', 'jntua men hostel', 'jntu boys hostel'
)
AND location_id = (SELECT id FROM locations WHERE name = 'JNTUA' LIMIT 1);

-- 4. Map distinct aliases to their respective canonical zones
INSERT INTO location_aliases (location_id, alias)
SELECT l.id, v.alias
FROM (
  VALUES
    ('JNTUA Main Gate', 'JNTUA Main Gate'),
    ('JNTUA Main Gate', 'JNTU Main Gate'),
    ('JNTUA Main Gate', 'JNTUA Gate'),
    ('JNTUA Main Gate', 'JNTUA Arch'),
    ('JNTUA Girls Hostel', 'JNTUA Girls Hostel'),
    ('JNTUA Girls Hostel', 'Girls Hostel JNTUA'),
    ('JNTUA Girls Hostel', 'JNTUA Women Hostel'),
    ('JNTUA Girls Hostel', 'JNTU Girls Hostel'),
    ('JNTUA Boys Hostel', 'JNTUA Boys Hostel'),
    ('JNTUA Boys Hostel', 'Boys Hostel JNTUA'),
    ('JNTUA Boys Hostel', 'JNTUA Men Hostel'),
    ('JNTUA Boys Hostel', 'JNTU Boys Hostel'),
    ('Beedi Colony', 'Beedi Colony'),
    ('Beedi Colony', 'Beedi Colony Madanapalle')
) AS v(zone_name, alias)
JOIN locations l ON l.name = v.zone_name
ON CONFLICT (location_id, alias) DO NOTHING;

-- 5. Link all 8 fare_areas to canonical locations
UPDATE fare_areas fa
SET location_id = l.id
FROM locations l
WHERE LOWER(TRIM(fa.name)) = LOWER(TRIM(l.name));

UPDATE fare_areas fa
SET location_id = l.id
FROM locations l
WHERE LOWER(TRIM(fa.name)) = 'cross road' AND LOWER(TRIM(l.name)) = 'cross' AND fa.location_id IS NULL;

-- 6. Add distance_km and fare_source to bookings table
ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS distance_km DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS fare_source VARCHAR(50) DEFAULT 'fixed';

-- 7. Outstation Trip Manual Payment Confirmation by Admin/Owner
ALTER TABLE trip_bookings
  ADD COLUMN IF NOT EXISTS payment_confirmed_at TIMESTAMP WITH TIME ZONE,
  ADD COLUMN IF NOT EXISTS payment_confirmed_by_admin_id INTEGER REFERENCES users(id) ON DELETE SET NULL;
