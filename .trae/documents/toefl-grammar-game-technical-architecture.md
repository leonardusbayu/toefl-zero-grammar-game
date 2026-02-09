## 1. Architecture design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Supabase SDK]
    C --> D[Supabase Authentication]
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
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (Authentication, Database, Storage)
- State Management: React Context API + useState/useEffect hooks
- UI Components: Custom components with Tailwind CSS

## 3. Route definitions
| Route | Purpose |
|-------|---------|
| / | Home page, displays welcome screen and game introduction |
| /game | Game page, presents grammar questions and handles gameplay |
| /results | Results page, shows final score and answer review |
| /progress | Progress page, displays user statistics and achievements |
| /login | Login page, allows users to authenticate |
| /register | Registration page, allows new users to create accounts |

## 4. API definitions

### 4.1 Core API

**User Authentication**
```
POST /auth/v1/token
```

Request:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| email | string | true | User email address |
| password | string | true | User password |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| access_token | string | JWT token for authenticated requests |
| refresh_token | string | Token for refreshing access |
| user | object | User profile information |

**Game Session Management**
```
GET /rest/v1/game_sessions
```

Request Headers:
- Authorization: Bearer {access_token}

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| id | uuid | Unique session identifier |
| user_id | uuid | Associated user ID |
| difficulty | string | Selected difficulty level |
| score | integer | Final score |
| accuracy | float | Accuracy percentage |
| completed_at | timestamp | Session completion time |

**Question Retrieval**
```
GET /rest/v1/questions?difficulty={level}
```

Request Parameters:
| Param Name | Param Type | isRequired | Description |
|------------|------------|------------|-------------|
| difficulty | string | false | Filter by difficulty level |
| category | string | false | Filter by grammar category |

Response:
| Param Name | Param Type | Description |
|------------|------------|-------------|
| id | uuid | Question identifier |
| question_text | string | The grammar question |
| options | array | Multiple choice options |
| correct_answer | string | Correct answer |
| explanation | string | Detailed explanation |
| difficulty | string | Question difficulty level |

## 5. Server architecture diagram
Not applicable - This project uses Supabase as a Backend-as-a-Service, eliminating the need for a custom server architecture.

## 6. Data model

### 6.1 Data model definition
```mermaid
erDiagram
    USERS ||--o{ GAME_SESSIONS : creates
    USERS ||--o{ USER_PROGRESS : has
    GAME_SESSIONS ||--o{ SESSION_QUESTIONS : contains
    QUESTIONS ||--o{ SESSION_QUESTIONS : answered_in

    USERS {
        uuid id PK
        string email UK
        string password_hash
        string name
        timestamp created_at
        timestamp last_login
    }
    
    GAME_SESSIONS {
        uuid id PK
        uuid user_id FK
        string difficulty
        integer total_score
        float accuracy_percentage
        integer time_taken
        timestamp started_at
        timestamp completed_at
    }
    
    USER_PROGRESS {
        uuid id PK
        uuid user_id FK
        string category
        integer total_questions
        integer correct_answers
        float average_score
        timestamp last_practiced
    }
    
    QUESTIONS {
        uuid id PK
        string question_text
        array options
        string correct_answer
        string explanation
        string difficulty
        string category
        timestamp created_at
    }
    
    SESSION_QUESTIONS {
        uuid id PK
        uuid session_id FK
        uuid question_id FK
        string user_answer
        boolean is_correct
        integer time_spent
        timestamp answered_at
    }
```

### 6.2 Data Definition Language

**Users Table**
```sql
-- create table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at DESC);
```

**Questions Table**
```sql
-- create table
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question_text TEXT NOT NULL,
    options JSONB NOT NULL,
    correct_answer VARCHAR(255) NOT NULL,
    explanation TEXT NOT NULL,
    difficulty VARCHAR(20) CHECK (difficulty IN ('easy', 'medium', 'hard')),
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_questions_difficulty ON questions(difficulty);
CREATE INDEX idx_questions_category ON questions(category);
```

**Game Sessions Table**
```sql
-- create table
CREATE TABLE game_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    difficulty VARCHAR(20) CHECK (difficulty IN ('easy', 'medium', 'hard')),
    total_score INTEGER DEFAULT 0,
    accuracy_percentage FLOAT DEFAULT 0,
    time_taken INTEGER DEFAULT 0,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- create index
CREATE INDEX idx_game_sessions_user_id ON game_sessions(user_id);
CREATE INDEX idx_game_sessions_completed_at ON game_sessions(completed_at DESC);
```

**Session Questions Table**
```sql
-- create table
CREATE TABLE session_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES game_sessions(id) ON DELETE CASCADE,
    question_id UUID REFERENCES questions(id),
    user_answer VARCHAR(255),
    is_correct BOOLEAN,
    time_spent INTEGER DEFAULT 0,
    answered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- create index
CREATE INDEX idx_session_questions_session_id ON session_questions(session_id);
CREATE INDEX idx_session_questions_question_id ON session_questions(question_id);
```

**User Progress Table**
```sql
-- create table
CREATE TABLE user_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL,
    total_questions INTEGER DEFAULT 0,
    correct_answers INTEGER DEFAULT 0,
    average_score FLOAT DEFAULT 0,
    last_practiced TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, category)
);

-- create index
CREATE INDEX idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX idx_user_progress_category ON user_progress(category);
```

**Supabase Row Level Security (RLS) Policies**
```sql
-- Enable RLS on tables
ALTER TABLE game_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_questions ENABLE ROW LEVEL SECURITY;

-- Grant permissions
GRANT SELECT ON questions TO anon;
GRANT ALL PRIVILEGES ON game_sessions TO authenticated;
GRANT ALL PRIVILEGES ON user_progress TO authenticated;
GRANT ALL PRIVILEGES ON session_questions TO authenticated;

-- Create policies
CREATE POLICY "Users can view their own sessions" ON game_sessions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sessions" ON game_sessions
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sessions" ON game_sessions
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own progress" ON user_progress
    FOR ALL USING (auth.uid() = user_id);
```