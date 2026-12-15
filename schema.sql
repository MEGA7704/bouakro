CREATE TABLE IF NOT EXISTS bk_families (
 id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, head TEXT NOT NULL, neighborhood TEXT DEFAULT '', history TEXT DEFAULT '', contact TEXT DEFAULT '', archived INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS bk_members (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), name TEXT NOT NULL, sex TEXT DEFAULT '', birth TEXT DEFAULT '', birthplace TEXT DEFAULT '', residence TEXT DEFAULT '', phone TEXT DEFAULT '', email TEXT DEFAULT '', profession TEXT DEFAULT '', education TEXT DEFAULT '', marital TEXT DEFAULT '', nationality TEXT DEFAULT '', status TEXT DEFAULT 'Vivant', death TEXT DEFAULT '', burial TEXT DEFAULT '', biography TEXT DEFAULT '', household TEXT DEFAULT '', consent INTEGER NOT NULL DEFAULT 0, code_hash TEXT UNIQUE, expiry TEXT, archived INTEGER NOT NULL DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS bk_member_family ON bk_members(family_id);
CREATE TABLE IF NOT EXISTS bk_relations (
 parent INTEGER NOT NULL REFERENCES bk_members(id), child INTEGER NOT NULL REFERENCES bk_members(id), kind TEXT NOT NULL CHECK(kind IN ('parent','conjoint')), PRIMARY KEY(parent,child,kind), CHECK(parent<>child)
);
CREATE TRIGGER IF NOT EXISTS bk_no_cycles BEFORE INSERT ON bk_relations WHEN NEW.kind='parent' BEGIN
 SELECT RAISE(ABORT,'Cycle de filiation') WHERE EXISTS (WITH RECURSIVE descendants(id) AS (SELECT NEW.child UNION SELECT r.child FROM bk_relations r JOIN descendants d ON r.parent=d.id WHERE r.kind='parent') SELECT 1 FROM descendants WHERE id=NEW.parent);
END;
CREATE TABLE IF NOT EXISTS bk_records (
 id INTEGER PRIMARY KEY AUTOINCREMENT, module TEXT NOT NULL, title TEXT NOT NULL, date TEXT DEFAULT '', location TEXT DEFAULT '', category TEXT DEFAULT '', description TEXT DEFAULT '', responsible TEXT DEFAULT '', status TEXT DEFAULT '', amount INTEGER NOT NULL DEFAULT 0 CHECK(amount>=0), member_id INTEGER REFERENCES bk_members(id), public INTEGER NOT NULL DEFAULT 0, archived INTEGER NOT NULL DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS bk_record_module ON bk_records(module,archived,id);
CREATE TABLE IF NOT EXISTS bk_media (
 id TEXT PRIMARY KEY, member_id INTEGER REFERENCES bk_members(id), record_id INTEGER REFERENCES bk_records(id), title TEXT NOT NULL, filename TEXT NOT NULL, mime TEXT NOT NULL, bytes INTEGER NOT NULL, shared INTEGER NOT NULL DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bk_campaigns (
 id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, description TEXT DEFAULT '', amount INTEGER NOT NULL CHECK(amount>0), target INTEGER NOT NULL DEFAULT 0 CHECK(target>=0), deadline TEXT DEFAULT '', open INTEGER NOT NULL DEFAULT 1, activity_id INTEGER REFERENCES bk_records(id), created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS bk_payments (
 id INTEGER PRIMARY KEY AUTOINCREMENT, member_id INTEGER NOT NULL REFERENCES bk_members(id), kind TEXT NOT NULL CHECK(kind IN ('monthly','annual','contribution')), campaign_id INTEGER REFERENCES bk_campaigns(id), amount INTEGER NOT NULL CHECK(amount>0), reference TEXT NOT NULL COLLATE NOCASE UNIQUE, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','confirmed','refused')), note TEXT DEFAULT '', created TEXT DEFAULT CURRENT_TIMESTAMP, confirmed_at TEXT, CHECK((kind='contribution' AND campaign_id IS NOT NULL) OR (kind='monthly' AND amount=1100 AND campaign_id IS NULL) OR (kind='annual' AND amount=10500 AND campaign_id IS NULL))
);
CREATE INDEX IF NOT EXISTS bk_payment_member ON bk_payments(member_id,status);
CREATE TRIGGER IF NOT EXISTS bk_payment_immutable BEFORE UPDATE ON bk_payments WHEN OLD.status<>'pending' BEGIN SELECT RAISE(ABORT,'Paiement déjà traité'); END;
CREATE TRIGGER IF NOT EXISTS bk_extend_subscription AFTER UPDATE OF status ON bk_payments WHEN OLD.status='pending' AND NEW.status='confirmed' AND NEW.kind IN ('monthly','annual') BEGIN
 UPDATE bk_members SET expiry = datetime(CASE WHEN expiry>datetime('now') THEN expiry ELSE datetime('now') END, CASE WHEN NEW.kind='monthly' THEN '+30 days' ELSE '+365 days' END) WHERE id=NEW.member_id;
END;
CREATE TABLE IF NOT EXISTS bk_sessions (token TEXT PRIMARY KEY, role TEXT NOT NULL, member_id INTEGER REFERENCES bk_members(id), csrf TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS bk_rate (key TEXT PRIMARY KEY, window INTEGER NOT NULL, attempts INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS bk_audit (id INTEGER PRIMARY KEY AUTOINCREMENT, actor TEXT NOT NULL, action TEXT NOT NULL, detail TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS bk_settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
-- Migration additive : ne supprime ni ne modifie les données existantes.
CREATE TABLE IF NOT EXISTS bk_family_branches (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), name TEXT NOT NULL, reference TEXT DEFAULT '', ancestor_id INTEGER REFERENCES bk_members(id), responsible_id INTEGER REFERENCES bk_members(id), history TEXT DEFAULT '', UNIQUE(family_id,name)
);
CREATE TABLE IF NOT EXISTS bk_member_details (
 member_id INTEGER PRIMARY KEY REFERENCES bk_members(id), branch_id INTEGER REFERENCES bk_family_branches(id), data TEXT NOT NULL DEFAULT '{}'
);
CREATE TABLE IF NOT EXISTS bk_family_entries (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), member_id INTEGER REFERENCES bk_members(id), branch_id INTEGER REFERENCES bk_family_branches(id), kind TEXT NOT NULL CHECK(kind IN ('fait','evenement','temoignage','archive')), title TEXT NOT NULL, date TEXT DEFAULT '', category TEXT DEFAULT '', location TEXT DEFAULT '', description TEXT DEFAULT '', data TEXT NOT NULL DEFAULT '{}', shared INTEGER NOT NULL DEFAULT 0, archived INTEGER NOT NULL DEFAULT 0, created TEXT DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS bk_family_entries_idx ON bk_family_entries(family_id,kind,archived);
CREATE TABLE IF NOT EXISTS bk_family_media (
 media_id TEXT PRIMARY KEY REFERENCES bk_media(id), family_id INTEGER NOT NULL REFERENCES bk_families(id), entry_id INTEGER REFERENCES bk_family_entries(id), branch_id INTEGER REFERENCES bk_family_branches(id), album TEXT DEFAULT '', date TEXT DEFAULT '', location TEXT DEFAULT '', description TEXT DEFAULT '', persons TEXT DEFAULT '', archived INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS bk_family_access (
 member_id INTEGER PRIMARY KEY REFERENCES bk_members(id), family_id INTEGER NOT NULL REFERENCES bk_families(id), role TEXT NOT NULL CHECK(role IN ('administrateur','contributeur','lecteur'))
);
CREATE TABLE IF NOT EXISTS bk_family_submissions (
 id INTEGER PRIMARY KEY AUTOINCREMENT, family_id INTEGER NOT NULL REFERENCES bk_families(id), author_id INTEGER NOT NULL REFERENCES bk_members(id), title TEXT NOT NULL, description TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','refused')), created TEXT DEFAULT CURRENT_TIMESTAMP
);
-- Additive and repeatable. The existing bk_relations table is not altered.
CREATE TABLE IF NOT EXISTS bk_relation_types (
 code TEXT PRIMARY KEY, label TEXT NOT NULL, inverse_label TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS bk_relation_details (
 parent INTEGER NOT NULL, child INTEGER NOT NULL, kind TEXT NOT NULL,
 type TEXT NOT NULL DEFAULT '', nature TEXT NOT NULL DEFAULT '', date TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', document_id TEXT REFERENCES bk_media(id),
 PRIMARY KEY(parent,child,kind),
 FOREIGN KEY(parent,child,kind) REFERENCES bk_relations(parent,child,kind) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS bk_family_links (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 person_a INTEGER NOT NULL REFERENCES bk_members(id), person_b INTEGER NOT NULL REFERENCES bk_members(id),
 type TEXT NOT NULL, nature TEXT NOT NULL DEFAULT '', date TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', document_id TEXT REFERENCES bk_media(id),
 CHECK(person_a<>person_b), UNIQUE(person_a,person_b,type)
);
CREATE INDEX IF NOT EXISTS bk_family_links_b ON bk_family_links(person_b);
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
