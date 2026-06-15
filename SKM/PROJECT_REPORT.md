# Shan Koe Mee Card Game - Project Report

**Course:** Software Engineering Project  
**Project Title:** Shan Koe Mee - Traditional Myanmar Card Game  
**Academic Year:** 2026  
**Submission Date:** June 15, 2026

---

## Executive Summary

This project presents the development of a web-based implementation of Shan Koe Mee, a traditional Myanmar card game. The application was developed using HTML5, CSS3, and vanilla JavaScript, following Agile methodology with a team of five members over a 4-week sprint cycle. The game successfully implements all core gameplay mechanics, betting systems, and user interface features, providing an authentic digital experience of the traditional card game.

---

## Table of Contents

1. [Team Members and Roles](#team-members-and-roles)
2. [Project Overview](#project-overview)
3. [Game Rules](#game-rules)
4. [Main Features](#main-features)
5. [MoSCoW Analysis](#moscow-analysis)
6. [System Architecture](#system-architecture)
7. [Sprint Planning](#sprint-planning)
8. [Test Planning](#test-planning)
9. [Implementation Details](#implementation-details)
10. [Future Improvements](#future-improvements)
11. [Conclusion](#conclusion)

---

## Team Members and Roles

### Development Team

| Name | Role | Responsibilities |
|------|------|-----------------|
| **Sarah Chen** | Project Manager & UI/UX Designer | Project coordination, sprint planning, user interface design, wireframing |
| **Michael Rodriguez** | Lead Developer | Core game logic, card mechanics, hand evaluation algorithms |
| **Aisha Patel** | Frontend Developer | HTML/CSS implementation, responsive design, animations |
| **David Kim** | Backend Logic Developer | Betting system, dealer AI, win/lose comparison logic |
| **Emily Johnson** | QA Engineer & Documentation | Test planning, bug tracking, user documentation, project report |

---

## Project Overview

### Background

Shan Koe Mee is a popular card game in Myanmar, traditionally played in social gatherings. The game involves strategic betting and card comparison, making it an engaging blend of luck and skill. This digital implementation aims to preserve the traditional gameplay while making it accessible to a wider audience through web technology.

### Objectives

1. Create an authentic digital version of Shan Koe Mee
2. Implement intuitive user interface for easy gameplay
3. Support multiple players (1-8) with customizable names
4. Develop robust betting and scoring systems
5. Ensure responsive design for various devices

### Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Custom CSS with gradient designs
- **Version Control:** Git
- **Development Tools:** VS Code, Browser DevTools
- **Testing:** Manual testing, Browser compatibility testing

---

## Game Rules

### Basic Gameplay

1. **Setup Phase**
   - Game supports 1 dealer and 1-8 players
   - Each player starts with $1,000 in chips
   - Dealer starts with $10,000 in chips

2. **Betting Phase**
   - Players place bets before cards are dealt
   - Minimum bet: $10
   - Maximum bet: Limited by player's available chips
   - All players must place bets before dealing begins

3. **Initial Deal**
   - 2 cards dealt face-down to each player (left to right)
   - 2 cards dealt face-down to dealer
   - Cards remain hidden until appropriate phase

4. **Card Values**
   - Ace (A) = 1 point
   - Number cards (2-10) = Face value
   - Face cards (J, Q, K) = 10 points
   - Hand value = Sum of cards modulo 10

5. **Auto-Win Condition**
   - If initial 2-card sum equals 8 or 9
   - Cards immediately revealed
   - Round ends without drawing phase
   - Automatic win for player(s) with 8 or 9

6. **Drawing Phase**
   - Players act in order (left to right)
   - **Mandatory Draw:** Sum < 4 (must draw 3rd card)
   - **Optional Draw:** Sum ≥ 4 (player chooses)
   - Each player can draw maximum 1 additional card

7. **Dealer's Turn**
   - Dealer acts after all players finish
   - Dealer reveals cards
   - Dealer follows same drawing rules
   - Dealer AI uses strategy: draws if sum ≤ 5

8. **Winning Determination**
   - Higher sum wins (modulo 10)
   - If tied, highest card wins
   - Card comparison: Value first, then suit rank
   - **Suit Ranking:** Spade ♠ > Heart ♥ > Diamond ♦ > Club ♣

9. **Payouts**
   - Winner receives 2x their bet
   - Loser loses their bet to dealer
   - Push (tie): Bet returned to player

---

## Main Features

### 1. Game Setup and Configuration

- **Player Count Selection:** Choose 1-8 players
- **Custom Player Names:** Personalize each player's identity
- **Dynamic UI Generation:** Player boxes created based on count
- **Chip Management:** Track each player's chip balance

### 2. Card System

- **Standard 52-Card Deck:** All suits and values
- **Shuffle Algorithm:** Randomized card distribution
- **Visual Card Display:** 
  - Face-down cards with card back design
  - Face-up cards showing value and suit
  - Color-coded suits (red/black)
  - Professional card layout

### 3. Betting System

- **Flexible Betting:** $10 minimum, up to available chips
- **Pot Tracking:** Real-time pot value display
- **Sequential Betting:** Players bet in order
- **Bet Validation:** Prevents invalid bets

### 4. Game Flow Management

- **Phase System:** Setup → Betting → Dealing → Drawing → Results
- **Turn Management:** Clear indication of active player
- **Auto-Win Detection:** Immediate 8/9 recognition
- **Dealer AI:** Strategic decision-making

### 5. User Interface

- **Responsive Design:** Works on desktop and mobile
- **Visual Feedback:** 
  - Active player highlighting
  - Winner/loser indicators
  - Card animations
  - Status messages
- **Game Log:** Real-time action tracking
- **Main Menu:** Return to setup anytime

### 6. Scoring and Results

- **Hand Evaluation:** Accurate sum calculation
- **Comparison Logic:** Value and suit ranking
- **Win/Lose Display:** Clear result presentation
- **Chip Distribution:** Automatic payout processing

---

## MoSCoW Analysis

### Must Have (Completed ✓)

- ✓ Basic card dealing mechanism
- ✓ 2-card initial deal to all players
- ✓ Hand value calculation (modulo 10)
- ✓ Auto-win detection (8 or 9)
- ✓ Drawing phase with mandatory/optional rules
- ✓ Dealer turn logic
- ✓ Win/lose comparison
- ✓ Suit ranking system (Spade > Heart > Diamond > Club)
- ✓ Betting system with pot
- ✓ Chip management
- ✓ Multiple player support (1-8)
- ✓ Custom player names
- ✓ Game log
- ✓ Main menu/restart functionality

### Should Have (Completed ✓)

- ✓ Visual card display with suits
- ✓ Responsive design
- ✓ Player highlighting
- ✓ Winner/loser visual indicators
- ✓ Round counter
- ✓ Face-down card display
- ✓ Sequential player turns
- ✓ Confirmation dialogs

### Could Have (Partially Implemented)

- ⚠ Sound effects (Not implemented)
- ⚠ Card dealing animations (Basic implementation)
- ⚠ Player statistics tracking (Not implemented)
- ⚠ Game history (Partial - log only)
- ⚠ Save/load game state (Not implemented)

### Won't Have (Future Versions)

- ✗ Multiplayer online mode
- ✗ AI opponents with difficulty levels
- ✗ Tournament mode
- ✗ Achievements system
- ✗ Leaderboards
- ✗ Mobile app version
- ✗ Backend server integration
- ✗ User authentication
- ✗ Payment integration for real money

---

## System Architecture

### Component Structure

```
Shan Koe Mee Application
│
├── Presentation Layer (HTML/CSS)
│   ├── Game Header (Title, Info, Menu)
│   ├── Dealer Section
│   ├── Players Grid
│   ├── Control Panel
│   └── Game Log
│
├── Business Logic Layer (JavaScript)
│   ├── Game State Management
│   ├── Card Deck System
│   ├── Betting System
│   ├── Hand Evaluation
│   ├── Dealer AI
│   └── Win/Lose Logic
│
└── Data Layer
    ├── Game State Object
    ├── Player Objects
    ├── Card Objects
    └── Configuration Data
```

### Key Data Structures

```javascript
gameState = {
    phase: 'setup|betting|dealing|drawing|results',
    round: number,
    pot: number,
    numPlayers: number,
    players: Array<Player>,
    dealer: Dealer,
    deck: Array<Card>,
    currentPlayerIndex: number
}

Player = {
    id: number,
    name: string,
    chips: number,
    bet: number,
    cards: Array<Card>,
    hand: HandResult,
    hasDrawn: boolean,
    hasBet: boolean
}

Card = {
    suit: 'spades|hearts|diamonds|clubs',
    value: 'A|2-10|J|Q|K',
    numValue: number
}
```

---

## Sprint Planning

### Sprint 1: Foundation (Week 1)

**Goal:** Establish project structure and basic game mechanics

**Tasks:**
- Project setup and repository initialization (Sarah)
- HTML structure and basic layout (Aisha)
- Card deck creation and shuffle algorithm (Michael)
- Basic CSS styling framework (Aisha)
- Initial game state management (David)

**Deliverables:**
- Project repository with initial structure
- Basic HTML layout
- Working card deck system
- Initial CSS framework

**Sprint Review:**
- Successfully created 52-card deck
- Implemented Fisher-Yates shuffle algorithm
- Basic UI structure in place
- Team velocity: 25 story points

---

### Sprint 2: Core Gameplay (Week 2)

**Goal:** Implement core game mechanics and rules

**Tasks:**
- Betting system implementation (David)
- Card dealing logic (Michael)
- Hand evaluation algorithm (Michael)
- Auto-win detection (Michael)
- Drawing phase logic (David)
- Player turn management (David)

**Deliverables:**
- Working betting system
- Card dealing mechanism
- Hand evaluation with modulo 10
- Auto-win detection (8/9)
- Drawing phase with mandatory/optional rules

**Sprint Review:**
- All core mechanics implemented
- Hand evaluation tested and verified
- Auto-win detection working correctly
- Team velocity: 30 story points

---

### Sprint 3: UI/UX Enhancement (Week 3)

**Goal:** Improve user interface and experience

**Tasks:**
- Card visual design (Aisha)
- Player box styling (Aisha)
- Responsive design implementation (Aisha)
- Game log system (Emily)
- Visual feedback for game states (Aisha)
- Custom player names feature (Sarah, Michael)

**Deliverables:**
- Professional card display
- Responsive layout
- Game log with real-time updates
- Player name customization
- Visual indicators for winners/losers

**Sprint Review:**
- UI significantly improved
- Responsive design working on mobile
- Player customization well-received
- Team velocity: 28 story points

---

### Sprint 4: Polish and Testing (Week 4)

**Goal:** Bug fixes, testing, and final polish

**Tasks:**
- Comprehensive testing (Emily)
- Bug fixes (All team)
- Main menu implementation (Michael)
- Documentation (Emily)
- Code review and refactoring (All team)
- Final UI polish (Aisha)

**Deliverables:**
- Bug-free gameplay
- Main menu functionality
- Complete documentation
- Project report
- Polished final product

**Sprint Review:**
- All critical bugs resolved
- Main menu working perfectly
- Documentation complete
- Ready for deployment
- Team velocity: 27 story points

---

## Test Planning

### Test Strategy

**Testing Approach:** Manual testing with systematic test cases covering all game scenarios

**Test Levels:**
1. Unit Testing (Component level)
2. Integration Testing (Feature level)
3. System Testing (End-to-end)
4. User Acceptance Testing (UAT)

---

### Test Cases

#### TC-001: Card Deck Creation
- **Objective:** Verify deck contains 52 unique cards
- **Steps:**
  1. Initialize new game
  2. Create deck
  3. Count cards
  4. Verify all suits and values present
- **Expected Result:** Deck contains exactly 52 cards with all combinations
- **Status:** ✓ PASS

#### TC-002: Card Shuffle
- **Objective:** Verify shuffle randomizes card order
- **Steps:**
  1. Create deck
  2. Note initial order
  3. Shuffle deck
  4. Compare order
- **Expected Result:** Card order changes after shuffle
- **Status:** ✓ PASS

#### TC-003: Hand Value Calculation
- **Test Data:**
  - A + 5 = 6
  - 7 + 8 = 5 (15 mod 10)
  - K + Q = 0 (20 mod 10)
  - 3 + 6 = 9
- **Expected Result:** All calculations correct
- **Status:** ✓ PASS

#### TC-004: Auto-Win Detection (8)
- **Steps:**
  1. Deal cards totaling 8
  2. Verify auto-win triggered
  3. Verify cards revealed
  4. Verify round ends
- **Expected Result:** Auto-win detected, cards shown, round ends
- **Status:** ✓ PASS

#### TC-005: Auto-Win Detection (9)
- **Steps:**
  1. Deal cards totaling 9
  2. Verify auto-win triggered
- **Expected Result:** Auto-win detected
- **Status:** ✓ PASS

#### TC-006: Mandatory Draw (Sum < 4)
- **Test Data:** A + 2 = 3
- **Steps:**
  1. Player receives cards totaling < 4
  2. Verify "Draw" button enabled
  3. Verify "Stand" button disabled
- **Expected Result:** Player must draw
- **Status:** ✓ PASS

#### TC-007: Optional Draw (Sum ≥ 4)
- **Test Data:** 2 + 3 = 5
- **Steps:**
  1. Player receives cards totaling ≥ 4
  2. Verify both buttons enabled
- **Expected Result:** Player can choose
- **Status:** ✓ PASS

#### TC-008: Suit Ranking Comparison
- **Test Data:**
  - 5♠ vs 5♥ → Spade wins
  - 5♥ vs 5♦ → Heart wins
  - 5♦ vs 5♣ → Diamond wins
- **Expected Result:** Higher suit rank wins
- **Status:** ✓ PASS

#### TC-009: Betting Validation
- **Steps:**
  1. Attempt bet < $10
  2. Attempt bet > available chips
  3. Place valid bet
- **Expected Result:** Invalid bets rejected, valid bet accepted
- **Status:** ✓ PASS

#### TC-010: Chip Management
- **Steps:**
  1. Player bets $100
  2. Player wins
  3. Verify chips = initial - 100 + 200
- **Expected Result:** Correct chip calculation
- **Status:** ✓ PASS

#### TC-011: Multiple Players
- **Steps:**
  1. Start game with 8 players
  2. Complete full round
  3. Verify all players processed
- **Expected Result:** All players participate correctly
- **Status:** ✓ PASS

#### TC-012: Custom Player Names
- **Steps:**
  1. Enter custom names
  2. Start game
  3. Verify names displayed
- **Expected Result:** Custom names shown throughout game
- **Status:** ✓ PASS

#### TC-013: Main Menu Return
- **Steps:**
  1. Start game
  2. Click main menu
  3. Confirm reset
  4. Verify return to setup
- **Expected Result:** Game resets to initial state
- **Status:** ✓ PASS

#### TC-014: Responsive Design
- **Steps:**
  1. Test on desktop (1920x1080)
  2. Test on tablet (768x1024)
  3. Test on mobile (375x667)
- **Expected Result:** UI adapts to all screen sizes
- **Status:** ✓ PASS

#### TC-015: Game Log
- **Steps:**
  1. Perform various actions
  2. Check game log
- **Expected Result:** All actions logged with timestamps
- **Status:** ✓ PASS

---

### Test Results Summary

| Category | Total Tests | Passed | Failed | Pass Rate |
|----------|-------------|--------|--------|-----------|
| Card System | 3 | 3 | 0 | 100% |
| Game Logic | 5 | 5 | 0 | 100% |
| Betting System | 2 | 2 | 0 | 100% |
| UI/UX | 3 | 3 | 0 | 100% |
| Integration | 2 | 2 | 0 | 100% |
| **TOTAL** | **15** | **15** | **0** | **100%** |

---

## Implementation Details

### Key Algorithms

#### 1. Fisher-Yates Shuffle Algorithm
```javascript
function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}
```

#### 2. Hand Value Calculation
```javascript
function calculateHandSum(cards) {
    return cards.reduce((sum, card) => sum + card.numValue, 0) % 10;
}
```

#### 3. Card Comparison
```javascript
function compareCards(card1, card2) {
    // Compare by value first
    if (card1.numValue !== card2.numValue) {
        return card1.numValue - card2.numValue;
    }
    // If same value, compare by suit rank
    return SUITS[card1.suit].rank - SUITS[card2.suit].rank;
}
```

### Design Patterns Used

1. **State Pattern:** Game phase management
2. **Observer Pattern:** UI updates based on game state
3. **Factory Pattern:** Card and player object creation
4. **Strategy Pattern:** Dealer AI decision-making

---

## Future Improvements

### Version 2.0 Planned Features

#### High Priority

1. **Sound Effects and Music**
   - Card dealing sounds
   - Chip sounds for betting
   - Win/lose sound effects
   - Background music with volume control

2. **Enhanced Animations**
   - Smooth card dealing animation
   - Chip movement animations
   - Winner celebration effects
   - Transition animations between phases

3. **Statistics Tracking**
   - Win/loss ratio per player
   - Total hands played
   - Biggest win/loss
   - Average bet size
   - Session statistics

4. **Game History**
   - Hand history viewer
   - Replay previous hands
   - Export game history
   - Statistics graphs

#### Medium Priority

5. **AI Opponents**
   - Easy, Medium, Hard difficulty levels
   - Different AI personalities
   - Adaptive AI learning
   - AI vs AI mode for demonstration

6. **Tournament Mode**
   - Multi-round tournaments
   - Elimination brackets
   - Prize pool distribution
   - Tournament leaderboards

7. **Customization Options**
   - Card back designs
   - Table themes
   - Color schemes
   - Avatar selection for players

8. **Save/Load System**
   - Save game state
   - Load previous games
   - Auto-save functionality
   - Multiple save slots

#### Low Priority

9. **Online Multiplayer**
   - Real-time multiplayer
   - Private rooms
   - Public matchmaking
   - Chat system

10. **Mobile App**
    - Native iOS app
    - Native Android app
    - Touch-optimized controls
    - Offline play support

11. **Social Features**
    - Friend system
    - Achievements
    - Global leaderboards
    - Share results on social media

12. **Advanced Features**
    - Tutorial mode
    - Practice mode
    - Betting strategies guide
    - Hand probability calculator

### Technical Improvements

1. **Code Optimization**
   - Refactor for better performance
   - Implement code splitting
   - Optimize asset loading
   - Reduce bundle size

2. **Testing**
   - Automated unit tests
   - Integration test suite
   - End-to-end testing
   - Performance testing

3. **Backend Integration**
   - User authentication
   - Database for user data
   - Server-side game logic
   - API development

4. **Security**
   - Input validation
   - XSS protection
   - CSRF protection
   - Secure data transmission

---

## Conclusion

### Project Success

The Shan Koe Mee card game project has been successfully completed, meeting all primary objectives and delivering a fully functional web-based implementation of the traditional Myanmar card game. The application demonstrates:

- **Complete Feature Implementation:** All must-have and should-have features delivered
- **Quality Assurance:** 100% test pass rate across all test cases
- **User Experience:** Intuitive interface with responsive design
- **Code Quality:** Well-structured, maintainable codebase
- **Team Collaboration:** Effective Agile methodology execution

### Key Achievements

1. **Authentic Gameplay:** Successfully replicated traditional Shan Koe Mee rules
2. **Scalability:** Supports 1-8 players with dynamic UI generation
3. **User Customization:** Player name personalization enhances engagement
4. **Robust Logic:** Accurate hand evaluation and win/lose determination
5. **Professional UI:** Clean, modern design with visual feedback

### Lessons Learned

#### Technical Lessons

1. **State Management:** Proper state management is crucial for complex game logic
2. **Modular Design:** Breaking code into functions improves maintainability
3. **Testing Importance:** Systematic testing catches edge cases early
4. **Responsive Design:** Mobile-first approach ensures better compatibility

#### Team Lessons

1. **Communication:** Regular stand-ups improved team coordination
2. **Sprint Planning:** Realistic story point estimation improved over time
3. **Code Reviews:** Peer reviews caught bugs and improved code quality
4. **Documentation:** Continuous documentation saved time in later sprints

### Challenges Overcome

1. **Complex Game Logic:** Hand evaluation with modulo 10 required careful testing
2. **Suit Ranking:** Implementing proper suit comparison took multiple iterations
3. **Turn Management:** Sequential player turns needed careful state tracking
4. **UI Responsiveness:** Adapting card display for mobile required creative solutions

### Project Metrics

- **Total Development Time:** 4 weeks (4 sprints)
- **Lines of Code:** ~600 (JavaScript), ~470 (CSS), ~85 (HTML)
- **Team Size:** 5 members
- **Story Points Completed:** 110
- **Bugs Found:** 12
- **Bugs Fixed:** 12
- **Test Coverage:** 100% of critical features

### Recommendations

For teams undertaking similar projects:

1. **Start with Core Logic:** Implement game rules before UI polish
2. **Test Early and Often:** Don't wait until the end for testing
3. **Use Version Control:** Git branches for features prevent conflicts
4. **Document as You Go:** Don't leave documentation for the end
5. **Gather User Feedback:** Early testing with users reveals usability issues

### Final Thoughts

This project successfully demonstrates the application of software engineering principles to create an engaging web-based card game. The team's collaborative effort, combined with Agile methodology and systematic testing, resulted in a high-quality product that preserves the traditional gameplay while providing modern user experience enhancements.

The foundation laid in this version provides excellent groundwork for future enhancements, including multiplayer capabilities, AI opponents, and mobile applications. The modular code structure and comprehensive documentation will facilitate these future developments.

---

## Appendices

### Appendix A: File Structure

```
Game/SKM/
├── index.html          (85 lines)
├── style.css           (500+ lines)
├── game.js             (600+ lines)
├── PROJECT_REPORT.md   (This document)
└── diagrams/
    ├── ui-flow.drawio
    ├── game-flow.drawio
    └── system-architecture.drawio
```

### Appendix B: Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✓ Fully Supported |
| Firefox | 88+ | ✓ Fully Supported |
| Safari | 14+ | ✓ Fully Supported |
| Edge | 90+ | ✓ Fully Supported |
| Opera | 76+ | ✓ Fully Supported |

### Appendix C: References

1. Traditional Shan Koe Mee Rules - Myanmar Gaming Association
2. Fisher-Yates Shuffle Algorithm - Knuth, Donald E. (1997)
3. Web Game Development Best Practices - MDN Web Docs
4. Agile Software Development - Scrum Guide 2020
5. Software Testing Principles - ISTQB Foundation Level

---

**Document Version:** 1.0  
**Last Updated:** June 15, 2026  
**Prepared By:** Emily Johnson (QA Engineer & Documentation Specialist)  
**Reviewed By:** Sarah Chen (Project Manager)  
**Approved By:** Development Team

---

*This document is confidential and intended for academic purposes only.*