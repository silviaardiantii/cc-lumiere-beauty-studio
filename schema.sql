-- Jalankan seluruh isi file ini di Neon SQL Editor.
CREATE TABLE IF NOT EXISTS treatments (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  description TEXT DEFAULT '',
  duration INTEGER NOT NULL CHECK (duration > 0),
  price NUMERIC(12,2) NOT NULL CHECK (price >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id BIGSERIAL PRIMARY KEY,
  customer_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  treatment_id BIGINT NOT NULL REFERENCES treatments(id) ON DELETE RESTRICT,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  notes TEXT DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'Menunggu'
    CHECK (status IN ('Menunggu', 'Dikonfirmasi', 'Selesai', 'Dibatalkan')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings (booking_date, booking_time);

INSERT INTO treatments (name, category, description, duration, price)
SELECT v.name, v.category, v.description, v.duration, v.price
FROM (VALUES
 ('Radiance Facial', 'Facial', 'Perawatan wajah untuk membantu kulit tampak lebih cerah, bersih, dan segar.', 60, 185000),
 ('Aromatherapy Massage', 'Massage', 'Pijatan relaksasi dengan essential oil pilihan untuk melepas penat.', 90, 220000),
 ('Hair Spa & Treatment', 'Hair Care', 'Nutrisi intensif untuk rambut lebih lembut, sehat, dan berkilau.', 75, 160000),
 ('Glow Body Scrub', 'Body Care', 'Eksfoliasi lembut untuk membantu mengangkat sel kulit mati.', 60, 145000)
) AS v(name, category, description, duration, price)
WHERE NOT EXISTS (SELECT 1 FROM treatments);
