-- V1.3.8 : migration additive, exécutable plusieurs fois.
CREATE TABLE IF NOT EXISTS bk_census (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, head TEXT NOT NULL, data TEXT NOT NULL,
 decisions TEXT NOT NULL DEFAULT '{}', status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','refused')),
 family_id INTEGER REFERENCES bk_families(id), member_id INTEGER REFERENCES bk_members(id),
 note TEXT DEFAULT '', created TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, reviewed TEXT
);
CREATE INDEX IF NOT EXISTS bk_census_status ON bk_census(status,created);
CREATE INDEX IF NOT EXISTS bk_census_member ON bk_census(member_id,status);
CREATE INDEX IF NOT EXISTS bk_census_family ON bk_census(family_id,status);
CREATE TABLE IF NOT EXISTS bk_census_files (
 id TEXT PRIMARY KEY, census_id TEXT NOT NULL REFERENCES bk_census(id), filename TEXT NOT NULL, mime TEXT NOT NULL, bytes INTEGER NOT NULL, kind TEXT NOT NULL DEFAULT 'document' CHECK(kind IN ('portrait','document'))
);
CREATE INDEX IF NOT EXISTS bk_census_files_dossier ON bk_census_files(census_id);
CREATE TABLE IF NOT EXISTS bk_census_imports (
 census_id TEXT PRIMARY KEY REFERENCES bk_census(id)
);
CREATE TRIGGER IF NOT EXISTS bk_census_pending_import BEFORE INSERT ON bk_census_imports
WHEN NOT EXISTS(SELECT 1 FROM bk_census WHERE id=NEW.census_id AND status='pending')
BEGIN SELECT RAISE(ABORT,'Dossier de recensement déjà traité'); END;
