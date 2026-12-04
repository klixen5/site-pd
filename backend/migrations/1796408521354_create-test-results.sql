-- Up Migration

CREATE TABLE test_results (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id BIGINT NOT NULL
        REFERENCES users(id) ON DELETE CASCADE,
    test_id BIGINT NOT NULL
        REFERENCES tests(id) ON DELETE CASCADE,
    score INTEGER NOT NULL
        CHECK (score BETWEEN 0 AND 100),
    passed BOOLEAN NOT NULL,
    completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    time_spent_seconds INTEGER NOT NULL
        CHECK (time_spent_seconds >= 0)
);

-- Down Migration

DROP TABLE test_results;