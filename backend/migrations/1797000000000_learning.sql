-- Up Migration
ALTER TABLE tests ALTER COLUMN time_limit_minutes DROP NOT NULL, ADD COLUMN archived BOOLEAN NOT NULL DEFAULT false;
CREATE TABLE attempts (
 id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 user_id BIGINT NOT NULL REFERENCES users ON DELETE CASCADE,
 test_id BIGINT NOT NULL REFERENCES tests ON DELETE RESTRICT,
 snapshot JSONB NOT NULL,
 started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 answers JSONB,
 completed_at TIMESTAMPTZ,
 CHECK ((completed_at IS NULL) = (answers IS NULL))
);
CREATE UNIQUE INDEX one_open_attempt ON attempts(user_id,test_id) WHERE completed_at IS NULL;
ALTER TABLE test_results ADD COLUMN attempt_id BIGINT UNIQUE REFERENCES attempts ON DELETE CASCADE;
CREATE INDEX results_history ON test_results(user_id,completed_at DESC);
ALTER TABLE documents ALTER COLUMN file_path DROP NOT NULL, ADD COLUMN content BYTEA,
 ADD CONSTRAINT document_source CHECK (num_nonnulls(content,file_path)=1);

-- Down Migration
DO $$ BEGIN
 IF EXISTS(SELECT FROM documents WHERE content IS NOT NULL) OR EXISTS(SELECT FROM attempts)
 OR EXISTS(SELECT FROM tests WHERE time_limit_minutes IS NULL OR archived)
 THEN RAISE EXCEPTION 'Export learning data before rolling back'; END IF;
END $$;
ALTER TABLE documents DROP CONSTRAINT document_source, DROP COLUMN content, ALTER COLUMN file_path SET NOT NULL;
DROP INDEX results_history;
ALTER TABLE test_results DROP COLUMN attempt_id;
DROP TABLE attempts;
ALTER TABLE tests DROP COLUMN archived, ALTER COLUMN time_limit_minutes SET NOT NULL;
