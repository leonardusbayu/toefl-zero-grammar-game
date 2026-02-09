## 1. Product Overview
An interactive web-based grammar game designed to help TOEFL iBT test takers master essential grammar concepts through engaging gameplay. The game transforms traditional grammar learning into an enjoyable experience with immediate feedback and progress tracking.

Target users: TOEFL iBT test takers seeking to improve their grammar skills through interactive practice. The game helps users identify and correct common grammar mistakes that appear in the TOEFL exam.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Guest User | No registration required | Access basic grammar exercises, limited progress tracking |
| Registered User | Email registration | Full access to all exercises, detailed progress tracking, achievement system |

### 2.2 Feature Module
The TOEFL iBT Zero Grammar Game consists of the following main pages:
1. **Home page**: Welcome screen, game instructions, difficulty selection, start game button.
2. **Game page**: Interactive grammar questions, timer, score display, immediate feedback.
3. **Results page**: Final score breakdown, correct/incorrect answers review, progress tracking.
4. **Progress page**: User statistics, achievement badges, grammar weakness analysis.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home page | Welcome section | Display game title, brief description, and attractive hero graphics |
| Home page | Instructions | Show clear rules, scoring system, and gameplay mechanics |
| Home page | Difficulty selection | Allow users to choose between Easy, Medium, and Hard grammar levels |
| Game page | Question display | Present grammar questions with multiple choice or fill-in-the-blank format |
| Game page | Timer system | Show countdown timer for each question with time-based scoring |
| Game page | Score tracking | Display current score and correct/incorrect streak counter |
| Game page | Feedback system | Provide immediate explanation for correct/incorrect answers |
| Results page | Score breakdown | Show total score, accuracy percentage, and time statistics |
| Results page | Answer review | Allow users to review all questions with correct answers and explanations |
| Progress page | Statistics dashboard | Display overall performance metrics and improvement trends |
| Progress page | Achievement system | Show earned badges and unlockable content based on performance |

## 3. Core Process
**Guest User Flow:**
1. Land on Home page and view game information
2. Select difficulty level and start game
3. Answer grammar questions with immediate feedback
4. View final results with basic statistics
5. Option to register for detailed progress tracking

**Registered User Flow:**
1. Login or register via email
2. Access personalized dashboard with progress overview
3. Choose specific grammar topics or general practice
4. Play games with detailed performance tracking
5. Review comprehensive results and progress analytics
6. Earn achievements and unlock advanced content

```mermaid
graph TD
    A[Home Page] --> B{User Type}
    B -->|Guest| C[Difficulty Selection]
    B -->|Registered| D[Personalized Dashboard]
    C --> E[Game Page]
    D --> E
    E --> F[Question Presentation]
    F --> G[User Answer]
    G --> H{Correct?}
    H -->|Yes| I[Add Score + Feedback]
    H -->|No| J[Show Explanation]
    I --> K{More Questions?}
    J --> K
    K -->|Yes| F
    K -->|No| L[Results Page]
    L --> M[Progress Page]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary colors**: Deep blue (#1E3A8A) for headers, white (#FFFFFF) for backgrounds
- **Secondary colors**: Green (#10B981) for correct answers, red (#EF4444) for incorrect
- **Button style**: Rounded corners with subtle shadows, hover effects for interactivity
- **Font**: Clean sans-serif (Inter or similar), 16px base size with clear hierarchy
- **Layout**: Card-based design with generous spacing, mobile-responsive grid system
- **Icons**: Educational-themed emojis and simple line icons for clarity

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home page | Welcome section | Centered hero card with game title, brief tagline, animated book emoji |
| Home page | Instructions | Accordion-style expandable sections with bullet points |
| Home page | Difficulty selection | Three large cards with icons (🟢 Easy, 🟡 Medium, 🔴 Hard) |
| Game page | Question area | Prominent question card with clear typography, multiple choice buttons |
| Game page | Timer/Score | Top bar with circular progress timer, score badge with animation |
| Game page | Feedback | Modal overlay with color-coded feedback and detailed explanation |
| Results page | Score display | Large circular progress chart showing accuracy percentage |
| Results page | Answer review | Scrollable list with expandable question cards |
| Progress page | Dashboard | Grid layout with stat cards, achievement badges in trophy format |

### 4.3 Responsiveness
Desktop-first design approach with mobile adaptation. The layout scales gracefully from desktop (1200px+) to tablet (768px) to mobile (320px). Touch interactions are optimized for mobile devices with larger tap targets and swipe gestures for navigation.

### 4.4 3D Scene Guidance
Not applicable for this grammar game project.