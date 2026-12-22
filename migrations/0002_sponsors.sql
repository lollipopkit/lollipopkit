DROP INDEX IF EXISTS idx_donations_created_at;
ALTER TABLE donations RENAME TO sponsors;
CREATE INDEX IF NOT EXISTS idx_sponsors_created_at_id ON sponsors(created_at ASC, id ASC);
