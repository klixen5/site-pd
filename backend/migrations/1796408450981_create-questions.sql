-- Up Migration

CREATE TABLE questions (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    test_id BIGINT NOT NULL
        REFERENCES tests(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    type TEXT NOT NULL
        CHECK (type IN ('single', 'multiple'))
);

-- Down Migration

DROP TABLE questions;