export const snapshotSql = `SELECT t.id,t.title,t.description,t.passing_score AS "passingScore",c.name AS category,
 COALESCE((SELECT jsonb_agg(jsonb_build_object('id',q.id::text,'text',q.text,'type',q.type,
 'options',COALESCE((SELECT jsonb_agg(jsonb_build_object('id',o.id::text,'text',o.text,'correct',o.is_correct) ORDER BY o.id)
 FROM question_options o WHERE o.question_id=q.id),'[]'::jsonb)) ORDER BY q.id)
 FROM questions q WHERE q.test_id=t.id),'[]'::jsonb) AS questions
 FROM tests t JOIN test_categories c ON c.id=t.category_id WHERE t.id=$1 AND NOT t.archived`
