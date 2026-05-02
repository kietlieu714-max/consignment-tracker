-- Consignment Tracker Database Schema
-- Run this in Supabase SQL Editor for quick setup

-- Create dropoffs table
CREATE TABLE dropoffs (
  id BIGSERIAL PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  market TEXT NOT NULL,
  product TEXT NOT NULL,
  packs_dropped INTEGER NOT NULL,
  free_samples INTEGER DEFAULT 0,
  recipient_name TEXT,
  price DECIMAL(10,2) DEFAULT 29.00,
  commission DECIMAL(10,2) DEFAULT 2.00
);

-- Create index for faster market queries
CREATE INDEX idx_dropoffs_market ON dropoffs(market);
CREATE INDEX idx_dropoffs_created_at ON dropoffs(created_at DESC);

-- Disable Row Level Security (for simplicity)
ALTER TABLE dropoffs DISABLE ROW LEVEL SECURITY;

-- Optional: Insert sample data to test
INSERT INTO dropoffs (market, product, packs_dropped, free_samples, recipient_name) VALUES
  ('zegarras', 'Tequenos de Vietnam', 5, 1, 'Max'),
  ('winnies', 'Tequenos de Vietnam', 2, 1, 'girl working there'),
  ('llimpipaq', 'Tequenos de Vietnam', 5, 1, 'daughter');
