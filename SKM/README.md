# Shan Koe Mee - Traditional Myanmar Card Game

A web-based implementation of the traditional Myanmar card game, Shan Koe Mee, developed as a software engineering project.

## 🎮 Quick Start

1. Open `index.html` in a web browser
2. Select number of players (1-8)
3. Click "Setup Players" and enter custom names
4. Click "Start Game" to begin
5. Place bets and enjoy the game!

## 📋 Project Documentation

This project includes comprehensive documentation:

### Main Documents
- **[PROJECT_REPORT.md](PROJECT_REPORT.md)** - Complete project report including:
  - Team members and roles
  - Game rules and features
  - MoSCoW analysis
  - Sprint planning (4 weeks)
  - Test planning and results
  - Implementation details
  - Future improvements

### Diagrams (Draw.io Format)
- **[ui-flow.drawio](ui-flow.drawio)** - User interface flow diagram
- **[game-process-flow.drawio](game-process-flow.drawio)** - Game process flow diagram
- **[system-architecture.drawio](system-architecture.drawio)** - System architecture diagram

> **Note:** Open `.drawio` files with [draw.io](https://app.diagrams.net/) or VS Code with Draw.io extension

## 🎯 Game Features

### Core Gameplay
- ✅ 1 Dealer vs 1-8 Players
- ✅ Standard 52-card deck with shuffle
- ✅ Betting system with chip management
- ✅ 2-card initial deal (face down)
- ✅ Auto-win detection (8 or 9)
- ✅ Drawing phase with mandatory/optional rules
- ✅ Dealer AI with strategy
- ✅ Win/lose comparison with suit ranking

### User Interface
- ✅ Custom player names
- ✅ Visual card display with suits
- ✅ Responsive design (desktop & mobile)
- ✅ Game log with real-time updates
- ✅ Main menu / restart functionality
- ✅ Winner/loser visual indicators

## 🎲 Game Rules Summary

### Card Values
- Ace (A) = 1 point
- Number cards (2-10) = Face value
- Face cards (J, Q, K) = 10 points
- **Hand value = Sum of cards modulo 10**

### Suit Ranking (High to Low)
1. ♠ Spade
2. ♥ Heart
3. ♦ Diamond
4. ♣ Club

### Gameplay Flow
1. **Betting Phase** - All players place bets
2. **Initial Deal** - 2 cards face down to each player and dealer
3. **Auto-Win Check** - If sum is 8 or 9, cards revealed immediately
4. **Drawing Phase** - Players draw in order:
   - Sum < 4: Mandatory draw
   - Sum ≥ 4: Optional draw
5. **Dealer Turn** - Dealer draws based on strategy
6. **Results** - Compare hands, determine winners, distribute chips

### Winning Logic
- Higher sum wins (modulo 10)
- If tied, highest card wins (value first, then suit rank)
- Winner receives 2x their bet

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Styling:** Custom CSS with gradients and animations
- **Architecture:** MVC-inspired pattern
- **No Dependencies:** Pure vanilla JavaScript

## 📁 File Structure

```
Game/SKM/
├── index.html                    # Main game page
├── style.css                     # Game styling
├── game.js                       # Game logic
├── README.md                     # This file
├── PROJECT_REPORT.md             # Comprehensive project report
├── ui-flow.drawio                # UI flow diagram
├── game-process-flow.drawio      # Game process diagram
└── system-architecture.drawio    # Architecture diagram
```

## 👥 Development Team

| Role | Responsibilities |
|------|-----------------|
| **Project Manager & UI/UX Designer** | Project coordination, sprint planning, UI design |
| **Lead Developer** | Core game logic, card mechanics, algorithms |
| **Frontend Developer** | HTML/CSS implementation, responsive design |
| **Backend Logic Developer** | Betting system, dealer AI, comparison logic |
| **QA Engineer & Documentation** | Testing, bug tracking, documentation |

## 📊 Project Metrics

- **Development Time:** 4 weeks (4 sprints)
- **Lines of Code:** ~1,200 total
  - JavaScript: ~600 lines
  - CSS: ~500 lines
  - HTML: ~85 lines
- **Test Coverage:** 100% of critical features
- **Browser Support:** Chrome, Firefox, Safari, Edge (latest versions)

## 🧪 Testing

All features have been thoroughly tested:
- ✅ Card deck creation and shuffling
- ✅ Hand value calculation
- ✅ Auto-win detection
- ✅ Drawing rules (mandatory/optional)
- ✅ Suit ranking comparison
- ✅ Betting validation
- ✅ Chip management
- ✅ Multiple players support
- ✅ Responsive design

See [PROJECT_REPORT.md](PROJECT_REPORT.md) for detailed test cases and results.

## 🚀 Future Enhancements (Version 2.0)

### High Priority
- Sound effects and background music
- Enhanced card dealing animations
- Statistics tracking per player
- Game history and replay feature

### Medium Priority
- AI opponents with difficulty levels
- Tournament mode
- Customization options (themes, card backs)
- Save/load game state

### Low Priority
- Online multiplayer
- Mobile app versions
- Social features and leaderboards
- Advanced analytics

## 📝 MoSCoW Analysis

### Must Have ✅ (All Completed)
- Basic card dealing mechanism
- Hand value calculation
- Auto-win detection
- Drawing phase rules
- Dealer logic
- Win/lose comparison
- Suit ranking system
- Betting system
- Multiple player support
- Custom player names

### Should Have ✅ (All Completed)
- Visual card display
- Responsive design
- Player highlighting
- Winner/loser indicators
- Game log
- Main menu

### Could Have ⚠️ (Partially Implemented)
- Sound effects (Not implemented)
- Advanced animations (Basic only)
- Statistics tracking (Not implemented)
- Save/load (Not implemented)

### Won't Have (Future Versions)
- Online multiplayer
- Backend server
- User authentication
- Payment integration

## 🎓 Academic Context

This project was developed as part of a Software Engineering course, demonstrating:
- Agile methodology (Scrum)
- Sprint planning and execution
- Team collaboration
- Software testing practices
- Documentation standards
- Version control (Git)

## 📄 License

This project is for educational purposes only.

## 🤝 Contributing

This is an academic project. For suggestions or improvements, please refer to the Future Enhancements section in the project report.

## 📞 Support

For questions or issues, please refer to:
1. [PROJECT_REPORT.md](PROJECT_REPORT.md) - Comprehensive documentation
2. Game diagrams - Visual representation of flows
3. Code comments - Inline documentation

---

**Project Status:** ✅ Completed  
**Version:** 1.0  
**Last Updated:** June 15, 2026  
**Academic Year:** 2026

---

*Developed with ❤️ by the Shan Koe Mee Development Team*