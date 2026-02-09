## 1. Product Overview
Interactive Tetris-style educational game designed for students with zero English knowledge to master TOEFL iBT 2026 jumbled word questions. Students memorize word positions by arranging falling word-blocks into complete sentences, building muscle memory for correct sentence structure through engaging gameplay.

This game transforms traditional TOEFL preparation into an addictive puzzle experience, helping students intuitively learn English sentence patterns without prior language knowledge.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Student | Email registration | Play game, track progress, view scores |
| Teacher | Invitation code registration | Create student accounts, view class progress, manage assignments |

### 2.2 Feature Module
The TOEFL Tetris game consists of the following main pages:
1. **Home page**: Game introduction, difficulty selection, progress overview.
2. **Game page**: Tetris gameplay area, word blocks, sentence preview, scoring system.
3. **Results page**: Score breakdown, sentence review, progress tracking.
4. **Progress page**: Learning statistics, achievement badges, improvement areas.
5. **Practice page**: Sentence library, custom practice mode, weak area training.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Game Introduction | Display animated tutorial showing how to play with visual cues for zero-English users. |
| Home page | Difficulty Selection | Choose from Beginner (3-word sentences), Intermediate (5-word sentences), Advanced (7+ word sentences). |
| Home page | Progress Overview | Show visual progress bars, recent scores, and unlocked achievements. |
| Game page | Tetris Gameplay Area | Falling word blocks that players drag/rotate to form sentences at the bottom. |
| Game page | Word Blocks | Color-coded blocks by word type (nouns=blue, verbs=red, articles=yellow) with visual icons. |
| Game page | Sentence Preview | Display target sentence structure as shadow/outline guide at the bottom. |
| Game page | Scoring System | Award points for correct placement, combo multipliers for consecutive correct sentences. |
| Game page | Visual Feedback | Green glow for correct placement, red shake for incorrect, particle effects for completion. |
| Results page | Score Breakdown | Show points earned, accuracy percentage, time taken, streak count. |
| Results page | Sentence Review | Replay completed sentences with audio pronunciation and visual highlighting. |
| Progress page | Learning Statistics | Track accuracy trends, sentence types mastered, average completion time. |
| Progress page | Achievement Badges | Unlock badges for milestones (First Sentence, Speed Demon, Perfect Streak). |
| Practice page | Sentence Library | Browse TOEFL 2026 question database by difficulty and sentence type. |
| Practice page | Custom Practice | Create custom sentence sets focusing on weak areas. |

## 3. Core Process
**Student Learning Flow:**
1. Student registers and selects difficulty level
2. Views animated tutorial with visual demonstrations
3. Starts game with falling word blocks
4. Recognizes word patterns through color coding and icons
5. Arranges blocks to match target sentence structure
6. Receives immediate visual feedback on placement
7. Completes sentence and sees celebration animation
8. Reviews correct sentence with audio playback
9. Tracks progress and unlocks new challenges

```mermaid
graph TD
  A[Home Page] --> B[Difficulty Selection]
  B --> C[Game Page]
  C --> D{Sentence Complete?}
  D -->|Yes| E[Results Page]
  D -->|No| C
  E --> F[Progress Page]
  E --> C
  F --> G[Practice Page]
  G --> C
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Deep blue (#1E3A8A) for professionalism, bright green (#10B981) for success
- **Secondary Colors**: Warm orange (#F59E0B) for attention, soft gray (#6B7280) for neutral elements
- **Button Style**: Rounded rectangles with subtle shadows and hover animations
- **Font**: Large, clear sans-serif fonts (minimum 18px) for international accessibility
- **Layout**: Card-based design with generous spacing and clear visual hierarchy
- **Icons**: Universal symbols (checkmarks, arrows, stars) avoiding text dependency

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Game Introduction | Full-screen animated demo with hand gestures showing drag-and-drop mechanics. |
| Home page | Difficulty Selection | Large colorful cards with number icons (3, 5, 7+) and progress indicators. |
| Game page | Tetris Gameplay Area | Dark background with bright falling blocks, grid lines for alignment guidance. |
| Game page | Word Blocks | Square blocks with large text, color-coded borders, subtle rotation animations. |
| Game page | Sentence Preview | Ghost/outline of target sentence at bottom with dashed connection lines. |
| Game page | Scoring System | Large score display with combo multipliers shown as glowing numbers. |
| Results page | Score Breakdown | Circular progress rings, star ratings, confetti animation for high scores. |
| Progress page | Learning Statistics | Line graphs showing improvement over time, trophy case for achievements. |

### 4.3 Responsiveness
- **Desktop-first** design with mobile adaptation
- **Touch optimization** for tablet gameplay with large touch targets (minimum 44px)
- **Responsive scaling** maintaining gameplay visibility on all screen sizes
- **Landscape mode** preferred for optimal Tetris board dimensions

### 4.4 3D Scene Guidance
- **Environment**: Clean, minimal 3D space with subtle depth effects
- **Lighting**: Soft ambient lighting with gentle shadows under falling blocks
- **Camera**: Fixed orthographic view optimized for puzzle gameplay
- **Animations**: Smooth block rotations, particle effects for successful placements
- **Performance**: Optimized for 60fps gameplay on standard devices