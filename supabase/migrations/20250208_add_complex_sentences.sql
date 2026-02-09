-- Add more varied sentences (Negative, Interrogative, Compound, Complex)

INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
-- Negative Sentences (Beginner/Intermediate)
('I do not like coffee.', '["I", "do", "not", "like", "coffee"]', '[0, 1, 2, 3, 4]', 'beginner', 'negative', '{"visual_hints": {"coffee": "☕", "like": "❤️", "not": "🚫"}}'),
('She did not see the bird.', '["She", "did", "not", "see", "the", "bird"]', '[0, 1, 2, 3, 4, 5]', 'beginner', 'negative', '{"visual_hints": {"bird": "🐦", "see": "👀", "not": "🚫"}}'),
('They are not playing today.', '["They", "are", "not", "playing", "today"]', '[0, 1, 2, 3, 4]', 'beginner', 'negative', '{"visual_hints": {"playing": "🎮", "today": "📅", "not": "🚫"}}'),

-- Interrogative Sentences (Questions)
('Do you like pizza?', '["Do", "you", "like", "pizza", "?"]', '[0, 1, 2, 3, 4]', 'beginner', 'interrogative', '{"visual_hints": {"pizza": "🍕", "like": "❤️", "?": "❓"}}'),
('Where is the library?', '["Where", "is", "the", "library", "?"]', '[0, 1, 2, 3, 4]', 'beginner', 'interrogative', '{"visual_hints": {"library": "📚", "where": "📍", "?": "❓"}}'),
('Can you help me?', '["Can", "you", "help", "me", "?"]', '[0, 1, 2, 3, 4]', 'beginner', 'interrogative', '{"visual_hints": {"help": "🤝", "?": "❓"}}'),
('Why are they running?', '["Why", "are", "they", "running", "?"]', '[0, 1, 2, 3, 4]', 'intermediate', 'interrogative', '{"visual_hints": {"running": "🏃", "?": "❓"}}'),

-- Compound Sentences (joined by coordinating conjunctions: for, and, nor, but, or, yet, so)
('I wanted to go, but it rained.', '["I", "wanted", "to", "go", "but", "it", "rained"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'compound', '{"visual_hints": {"rained": "🌧️", "go": "🚶"}}'),
('He likes tea, and she likes coffee.', '["He", "likes", "tea", "and", "she", "likes", "coffee"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'compound', '{"visual_hints": {"tea": "🍵", "coffee": "☕"}}'),
('You can study now, or you can sleep.', '["You", "can", "study", "now", "or", "you", "can", "sleep"]', '[0, 1, 2, 3, 4, 5, 6, 7]', 'intermediate', 'compound', '{"visual_hints": {"study": "📖", "sleep": "😴"}}'),
('The sun set, so it became dark.', '["The", "sun", "set", "so", "it", "became", "dark"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'compound', '{"visual_hints": {"sun": "☀️", "dark": "🌑"}}'),

-- Complex Sentences (subordinate clauses)
('When the bell rang, the students left.', '["When", "the", "bell", "rang", "the", "students", "left"]', '[0, 1, 2, 3, 4, 5, 6]', 'advanced', 'complex', '{"visual_hints": {"bell": "🔔", "students": "👨‍🎓", "left": "🚪"}}'),
('Because it was hot, we went swimming.', '["Because", "it", "was", "hot", "we", "went", "swimming"]', '[0, 1, 2, 3, 4, 5, 6]', 'advanced', 'complex', '{"visual_hints": {"hot": "🔥", "swimming": "🏊"}}'),
('Although he was tired, he finished the work.', '["Although", "he", "was", "tired", "he", "finished", "the", "work"]', '[0, 1, 2, 3, 4, 5, 6, 7]', 'advanced', 'complex', '{"visual_hints": {"tired": "😫", "work": "💼"}}'),
('If you study hard, you will pass the exam.', '["If", "you", "study", "hard", "you", "will", "pass", "the", "exam"]', '[0, 1, 2, 3, 4, 5, 6, 7, 8]', 'advanced', 'complex', '{"visual_hints": {"study": "📖", "exam": "📝", "pass": "✅"}}'),

-- Longer Sentences
('The quick brown fox jumps over the lazy dog.', '["The", "quick", "brown", "fox", "jumps", "over", "the", "lazy", "dog"]', '[0, 1, 2, 3, 4, 5, 6, 7, 8]', 'advanced', 'declarative', '{"visual_hints": {"fox": "🦊", "dog": "🐶", "jumps": "⬆️"}}'),
('She went to the market to buy some fresh vegetables.', '["She", "went", "to", "the", "market", "to", "buy", "some", "fresh", "vegetables"]', '[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]', 'advanced', 'declarative', '{"visual_hints": {"market": "🏪", "vegetables": "🥦", "buy": "🛒"}}');
