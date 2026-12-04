-- Up Migration

CREATE TABLE document_categories (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    section TEXT NOT NULL
        CHECK (section IN ('documents', 'trainings')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (section, name)
);

-- Down Migration

DROP TABLE document_categories;