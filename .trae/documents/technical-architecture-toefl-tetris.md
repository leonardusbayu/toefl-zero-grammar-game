## 1. Architecture design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Supabase SDK]
  C --> D[Supabase Auth]
  C --> E[Supabase Database]
  C --> F[Supabase Storage]

  subgraph "Frontend Layer"
      B
  end

  subgraph "Service Layer (Provided by Supabase)"
      D
      E
      F
  end
```

## 2. Technology Description
- **Frontend**: React@18 + tailwindcss@3 + vite
- **Initialization Tool**: vite-init
- **Backend**: Supabase (Authentication, PostgreSQL Database, File Storage)
- **Game Engine**: HTML5 Canvas with custom Tetris logic
- **Audio**: Web Audio API for pronunciation playback

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Home page with game introduction and difficulty selection |
| /game | Main Tetris gameplay interface |
| /results | Score breakdown and sentence review |
| /progress | Learning statistics and achievements |
| /practice | Custom practice mode and sentence library |
| /login | User authentication |
| /register | New user registration |

## 4. API definitions

### 4.1 Core API

**User authentication related**
```
POST /api/auth/login
```

Request:
| Param Name| Param Type  | isRequired  | Description |
|-----------|-------------|-------------|-------------|
| email     | string      | true        | User email address |
| password  | string      | true        | User password |

Response:
| Param Name| Param Type  | Description |
|-----------|-------------|-------------|
| user      | object      | User data including id, email, role |
| session   | object      | Authentication session token |

**Game progress tracking**
```
POST /api/game/complete
```

Request:
| Param Name| Param Type  | isRequired  | Description |
|-----------|-------------|-------------|-------------|
| user_id   | uuid        | true        | User identifier |
| sentence_id | uuid      | true        | Completed sentence identifier |
| score     | integer     | true        | Points earned |
| time_taken | integer    | true        | Completion time in seconds |
| accuracy  | float       | true        | Placement accuracy percentage |

## 5. Server architecture diagram
```mermaid
graph TD
  A[Client / Frontend] --> B[Supabase Client SDK]
  B --> C[Supabase Auth Service]
  B --> D[Supabase Database]
  B --> E[Supabase Storage]

  subgraph "Client Side"
      A
  end

  subgraph "Supabase Services"
      C
      D
      E
  end
```

## 6. Data model

### 6.1 Data model definition
```mermaid
erDiagram
  USERS ||--o{ GAME_SESSIONS : creates
  USERS ||--o{ PROGRESS_TRACKING : has
  SENTENCES ||--o{ GAME_SESSIONS : contains
  SENTENCES ||--o{ WORD_BLOCKS : contains

  USERS {
      uuid id PK
      string email
      string role
      timestamp created_at
      timestamp last_active
  }
  
  SENTENCES {
      uuid id PK
      string original_sentence
      string jumbled_words
      string correct_order
      string difficulty_level
      string sentence_type
      json word_metadata
      timestamp created_at
  }
  
  GAME_SESSIONS {
      uuid id PK
      uuid user_id FK
      uuid sentence_id FK
      integer score
      integer time_taken
      float accuracy
      boolean completed
      json word_placements
      timestamp created_at
  }
  
  PROGRESS_TRACKING {
      uuid id PK
      uuid user_id FK
      string skill_area
      integer total_attempts
      integer successful_attempts
      float average_accuracy
      integer best_score
      timestamp last_practiced
  }
  
  WORD_BLOCKS {
      uuid id PK
      uuid sentence_id FK
      string word_text
      integer correct_position
      string word_type
      string color_code
      json visual_metadata
  }
```

### 6.2 Data Definition Language

**Users Table (users)**
```sql
-- create table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'teacher')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_active TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- grant permissions
GRANT SELECT ON users TO anon;
GRANT ALL PRIVILEGES ON users TO authenticated;
```

**Sentences Table (sentences)**
```sql
-- create table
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

-- create index
CREATE INDEX idx_sentences_difficulty ON sentences(difficulty_level);
CREATE INDEX idx_sentences_type ON sentences(sentence_type);

-- grant permissions
GRANT SELECT ON sentences TO anon;
GRANT ALL PRIVILEGES ON sentences TO authenticated;
```

**Game Sessions Table (game_sessions)**
```sql
-- create table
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

-- create index
CREATE INDEX idx_game_sessions_user_id ON game_sessions(user_id);
CREATE INDEX idx_game_sessions_sentence_id ON game_sessions(sentence_id);
CREATE INDEX idx_game_sessions_completed ON game_sessions(completed);

-- grant permissions
GRANT SELECT ON game_sessions TO anon;
GRANT ALL PRIVILEGES ON game_sessions TO authenticated;
```

**Progress Tracking Table (progress_tracking)**
```sql
-- create table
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

-- create index
CREATE INDEX idx_progress_user_id ON progress_tracking(user_id);
CREATE INDEX idx_progress_skill_area ON progress_tracking(skill_area);

-- grant permissions
GRANT SELECT ON progress_tracking TO anon;
GRANT ALL PRIVILEGES ON progress_tracking TO authenticated;
```

**Sample TOEFL 2026 Question Data**
```sql
-- Insert sample beginner sentences
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
('The cat sits on the mat.', '["The", "cat", "sits", "on", "the", "mat"]', '[0, 1, 2, 3, 4, 5]', 'beginner', 'simple_present', '{"audio_file": "beginner_001.mp3", "visual_hints": {"cat": "🐱", "mat": "🟫"}}'),
('She reads books every day.', '["She", "reads", "books", "every", "day"]', '[0, 1, 2, 3, 4]', 'beginner', 'simple_present', '{"audio_file": "beginner_002.mp3", "visual_hints": {"reads": "📖", "day": "☀️"}}');

-- Insert sample intermediate sentences
INSERT INTO sentences (original_sentence, jumbled_words, correct_order, difficulty_level, sentence_type, word_metadata) VALUES
('The professor explained the complex theory clearly.', '["The", "professor", "explained", "the", "complex", "theory", "clearly"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'past_simple', '{"audio_file": "intermediate_001.mp3", "visual_hints": {"professor": "👨‍🏫", "theory": "💭"}}'),
('Students must complete their assignments before Friday.', '["Students", "must", "complete", "their", "assignments", "before", "Friday"]', '[0, 1, 2, 3, 4, 5, 6]', 'intermediate', 'modal_verb', '{"audio_file": "intermediate_002.mp3", "visual_hints": {"students": "👨‍🎓", "assignments": "📋"}}');
```