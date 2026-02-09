
-- Insert varied and complex sentences
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
-- Compound Sentences (Intermediate/Advanced)
('I wanted to go to the party, but I was too tired.', 
 '["I", "wanted", "to", "go", "to", "the", "party", "but", "I", "was", "too", "tired"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]', 
 'intermediate', 'compound', 
 '{"visual_hints": {"party": "🎉", "tired": "😴"}}'),

('She studied very hard, so she passed the exam with flying colors.', 
 '["She", "studied", "very", "hard", "so", "she", "passed", "the", "exam", "with", "flying", "colors"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]', 
 'intermediate', 'compound', 
 '{"visual_hints": {"studied": "📚", "passed": "✅", "exam": "📝"}}'),

-- Complex Sentences (Advanced)
('Although it was raining heavily, we decided to go for a hike.', 
 '["Although", "it", "was", "raining", "heavily", "we", "decided", "to", "go", "for", "a", "hike"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]', 
 'advanced', 'complex', 
 '{"visual_hints": {"raining": "🌧️", "hike": "🥾"}}'),

('Because he missed the bus, he was late for the important meeting.', 
 '["Because", "he", "missed", "the", "bus", "he", "was", "late", "for", "the", "important", "meeting"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]', 
 'advanced', 'complex', 
 '{"visual_hints": {"bus": "🚌", "meeting": "🤝"}}'),

-- Interrogative Sentences (Questions)
('Where did you put the keys that I gave you yesterday?', 
 '["Where", "did", "you", "put", "the", "keys", "that", "I", "gave", "you", "yesterday"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]', 
 'intermediate', 'interrogative', 
 '{"visual_hints": {"keys": "🔑", "yesterday": "📅"}}'),

('Why are the students waiting outside the classroom?', 
 '["Why", "are", "the", "students", "waiting", "outside", "the", "classroom"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7]', 
 'beginner', 'interrogative', 
 '{"visual_hints": {"students": "🎒", "classroom": "🏫"}}'),

-- Negative Sentences
('He does not agree with the new policy changes.', 
 '["He", "does", "not", "agree", "with", "the", "new", "policy", "changes"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8]', 
 'intermediate', 'negative', 
 '{"visual_hints": {"agree": "👍", "policy": "📜"}}'),

('They have not finished their project yet.', 
 '["They", "have", "not", "finished", "their", "project", "yet"]', 
 '[0, 1, 2, 3, 4, 5, 6]', 
 'beginner', 'negative', 
 '{"visual_hints": {"project": "🏗️", "finished": "🏁"}}'),

-- Passive Voice
('The delicious cake was baked by my grandmother.', 
 '["The", "delicious", "cake", "was", "baked", "by", "my", "grandmother"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7]', 
 'intermediate', 'passive', 
 '{"visual_hints": {"cake": "🎂", "grandmother": "👵"}}'),

('The decision will be announced by the committee tomorrow.', 
 '["The", "decision", "will", "be", "announced", "by", "the", "committee", "tomorrow"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8]', 
 'advanced', 'passive', 
 '{"visual_hints": {"announced": "📢", "tomorrow": "🌅"}}'),

-- Relative Clauses
('The book that is on the table belongs to me.', 
 '["The", "book", "that", "is", "on", "the", "table", "belongs", "to", "me"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]', 
 'beginner', 'relative_clause', 
 '{"visual_hints": {"book": "📖", "table": "🪑"}}'),

('The scientist who discovered the cure won a Nobel Prize.', 
 '["The", "scientist", "who", "discovered", "the", "cure", "won", "a", "Nobel", "Prize"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]', 
 'advanced', 'relative_clause', 
 '{"visual_hints": {"scientist": "👩‍🔬", "prize": "🏆"}}'),

-- Inversion (Advanced)
('Rarely have I seen such a beautiful sunset.', 
 '["Rarely", "have", "I", "seen", "such", "a", "beautiful", "sunset"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7]', 
 'advanced', 'inversion', 
 '{"visual_hints": {"sunset": "🌇", "beautiful": "✨"}}'),

('Never will I forget this amazing experience.', 
 '["Never", "will", "I", "forget", "this", "amazing", "experience"]', 
 '[0, 1, 2, 3, 4, 5, 6, 7]', 
 'advanced', 'inversion', 
 '{"visual_hints": {"experience": "🎢", "forget": "🧠"}}');
