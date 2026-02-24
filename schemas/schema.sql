-- AMS Color Match Database Schema

-- Multicolor print models from MakerWorld/Printables
CREATE TABLE IF NOT EXISTS prints (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  source TEXT NOT NULL CHECK(source IN ('makerworld', 'printables', 'user')),
  source_id TEXT,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  color_count INTEGER NOT NULL DEFAULT 1,
  category TEXT NOT NULL DEFAULT 'Other',
  downloads INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  description TEXT,
  submitted_by TEXT,
  status TEXT NOT NULL DEFAULT 'approved' CHECK(status IN ('pending', 'approved', 'rejected')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(source, source_id)
);

-- Colors associated with each print
CREATE TABLE IF NOT EXISTS print_colors (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  print_id INTEGER NOT NULL REFERENCES prints(id) ON DELETE CASCADE,
  hex TEXT NOT NULL,
  color_name TEXT,
  slot_order INTEGER NOT NULL DEFAULT 0,
  confidence TEXT NOT NULL DEFAULT 'manual' CHECK(confidence IN ('auto', 'manual', 'verified'))
);

-- Rate limiting for submissions
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ip_hash TEXT NOT NULL,
  print_id INTEGER REFERENCES prints(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_prints_source ON prints(source);
CREATE INDEX IF NOT EXISTS idx_prints_status ON prints(status);
CREATE INDEX IF NOT EXISTS idx_prints_category ON prints(category);
CREATE INDEX IF NOT EXISTS idx_print_colors_print_id ON print_colors(print_id);
CREATE INDEX IF NOT EXISTS idx_print_colors_hex ON print_colors(hex);
CREATE INDEX IF NOT EXISTS idx_submissions_ip ON submissions(ip_hash, created_at);
