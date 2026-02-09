-- Insert more beginner sentences
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
('The dog runs fast.', '["The", "dog", "runs", "fast"]', '[0, 1, 2, 3]', 'beginner', 'simple_present', '{"visual_hints": {"dog": "🐶", "runs": "🏃", "fast": "⚡"}}'),
('I like red apples.', '["I", "like", "red", "apples"]', '[0, 1, 2, 3]', 'beginner', 'simple_present', '{"visual_hints": {"like": "❤️", "red": "🔴", "apples": "🍎"}}'),
('Birds fly in the sky.', '["Birds", "fly", "in", "the", "sky"]', '[0, 1, 2, 3, 4]', 'beginner', 'simple_present', '{"visual_hints": {"birds": "🐦", "fly": "✈️", "sky": "☁️"}}'),
('He drinks water.', '["He", "drinks", "water"]', '[0, 1, 2]', 'beginner', 'simple_present', '{"visual_hints": {"drinks": "🥤", "water": "💧"}}'),
('We play soccer.', '["We", "play", "soccer"]', '[0, 1, 2]', 'beginner', 'simple_present', '{"visual_hints": {"play": "🎮", "soccer": "⚽"}}');

-- Insert more intermediate sentences
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
('The scientist discovered a new planet.', '["The", "scientist", "discovered", "a", "new", "planet"]', '[0, 1, 2, 3, 4, 5]', 'intermediate', 'past_simple', '{"visual_hints": {"scientist": "👩‍🔬", "discovered": "🔭", "planet": "🪐"}}'),
('They will travel to France next summer.', '["They", "will", "travel", "to", "France", "next", "summer"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'future_simple', '{"visual_hints": {"travel": "🧳", "france": "🇫🇷", "summer": "☀️"}}'),
('She has finished her homework already.', '["She", "has", "finished", "her", "homework", "already"]', '[0, 1, 2, 3, 4, 5]', 'intermediate', 'present_perfect', '{"visual_hints": {"finished": "✅", "homework": "📚"}}'),
('The car stopped at the red light.', '["The", "car", "stopped", "at", "the", "red", "light"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'past_simple', '{"visual_hints": {"car": "🚗", "stopped": "🛑", "light": "🚦"}}');

-- Insert advanced sentences
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
('Although it rained heavily, the match continued.', '["Although", "it", "rained", "heavily", "the", "match", "continued"]', '[0, 1, 2, 3, 4, 5, 6]', 'advanced', 'complex_sentence', '{"visual_hints": {"rained": "🌧️", "match": "🏟️"}}'),
('The technology that we use today is amazing.', '["The", "technology", "that", "we", "use", "today", "is", "amazing"]', '[0, 1, 2, 3, 4, 5, 6, 7]', 'advanced', 'relative_clause', '{"visual_hints": {"technology": "💻", "amazing": "✨"}}'),
('If I had known, I would have come earlier.', '["If", "I", "had", "known", "I", "would", "have", "come", "earlier"]', '[0, 1, 2, 3, 4, 5, 6, 7, 8]', 'advanced', 'conditional_3', '{"visual_hints": {"known": "💡", "earlier": "⏰"}}');
