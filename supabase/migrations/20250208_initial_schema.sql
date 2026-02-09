-- Create tables
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    -- password_hash is handled by Supabase Auth, but we keep this for our custom user data if needed, 
    -- though usually we link to auth.users. For this schema based on PRD, we'll keep it as defined but 
    -- in practice with Supabase Auth we might just use the auth.users id.
    -- Let's stick to the PRD schema but mapped to Supabase Auth where possible.
    -- Actually, for Supabase integration, it's best to rely on auth.users for auth.
    -- We will create a public.users profile table that references auth.users.
    -- However, to strictly follow the provided DDL in PRD:
    password_hash VARCHAR(255) NOT NULL DEFAULT 'managed_by_supabase_auth', 
    role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'teacher')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_active TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE sentences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_sentence TEXT NOT NULL,
    jumbled_words JSONB NOT NULL,
    correct_order JSONB NOT NULL,
    difficulty_level VARCHAR(20) CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
    sentence_type VARCHAR(50),
    word_metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE game_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    sentence_id UUID REFERENCES sentences(id) ON DELETE CASCADE,
    score INTEGER DEFAULT 0,
    time_taken INTEGER,
    accuracy FLOAT,
    completed BOOLEAN DEFAULT false,
    word_placements JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE progress_tracking (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    skill_area VARCHAR(100),
    total_attempts INTEGER DEFAULT 0,
    successful_attempts INTEGER DEFAULT 0,
    average_accuracy FLOAT DEFAULT 0.0,
    best_score INTEGER DEFAULT 0,
    last_practiced TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_sentences_difficulty ON sentences(difficulty_level);
CREATE INDEX idx_sentences_type ON sentences(sentence_type);
CREATE INDEX idx_game_sessions_user_id ON game_sessions(user_id);
CREATE INDEX idx_game_sessions_sentence_id ON game_sessions(sentence_id);
CREATE INDEX idx_game_sessions_completed ON game_sessions(completed);
CREATE INDEX idx_progress_user_id ON progress_tracking(user_id);
CREATE INDEX idx_progress_skill_area ON progress_tracking(skill_area);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE sentences ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_tracking ENABLE ROW LEVEL SECURITY;

-- Grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;

GRANT SELECT ON sentences TO anon;
GRANT ALL PRIVILEGES ON sentences TO authenticated;

GRANT SELECT ON game_sessions TO anon;
GRANT ALL PRIVILEGES ON game_sessions TO authenticated;

GRANT SELECT ON progress_tracking TO anon;
GRANT ALL PRIVILEGES ON progress_tracking TO authenticated;

-- Insert sample data
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
('The cat sits on the mat.', '["The", "cat", "sits", "on", "the", "mat"]', '[0, 1, 2, 3, 4, 5]', 'beginner', 'simple_present', '{"audio_file": "beginner_001.mp3", "visual_hints": {"cat": "🐱", "mat": "🟫"}}'),
('She reads books every day.', '["She", "reads", "books", "every", "day"]', '[0, 1, 2, 3, 4]', 'beginner', 'simple_present', '{"audio_file": "beginner_002.mp3", "visual_hints": {"reads": "📖", "day": "☀️"}}'),
('The professor explained the complex theory clearly.', '["The", "professor", "explained", "the", "complex", "theory", "clearly"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'past_simple', '{"audio_file": "intermediate_001.mp3", "visual_hints": {"professor": "👨‍🏫", "theory": "💭"}}'),
('Students must complete their assignments before Friday.', '["Students", "must", "complete", "their", "assignments", "before", "Friday"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'modal_verb', '{"audio_file": "intermediate_002.mp3", "visual_hints": {"students": "👨‍🎓", "assignments": "📋"}}');
