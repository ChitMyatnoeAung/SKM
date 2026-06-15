// Game State
let gameState = {
    phase: 'setup', // setup, betting, dealing, drawing, dealer-draw, results
    round: 1,
    pot: 0,
    numPlayers: 3,
    players: [],
    dealer: null,
    deck: [],
    currentPlayerIndex: 0
};

// Suit rankings: Spade > Heart > Diamond > Club
const SUITS = {
    spades: { name: 'spades', symbol: '♠', rank: 4, color: 'black' },
    hearts: { name: 'hearts', symbol: '♥', rank: 3, color: 'red' },
    diamonds: { name: 'diamonds', symbol: '♦', rank: 2, color: 'red' },
    clubs: { name: 'clubs', symbol: '♣', rank: 1, color: 'black' }
};

const VALUES = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

// Setup Players - Show name input fields
function setupPlayers() {
    const numPlayers = parseInt(document.getElementById('numPlayers').value);
    
    if (numPlayers < 1 || numPlayers > 8) {
        alert('Please enter a number between 1 and 8');
        return;
    }
    
    gameState.numPlayers = numPlayers;
    
    // Show player names section
    const playerNamesSection = document.getElementById('playerNamesSection');
    const playerNamesInputs = document.getElementById('playerNamesInputs');
    playerNamesInputs.innerHTML = '';
    
    // Create input fields for each player
    for (let i = 0; i < numPlayers; i++) {
        const inputDiv = document.createElement('div');
        inputDiv.className = 'player-name-input';
        inputDiv.innerHTML = `
            <label for="playerName${i + 1}">Player ${i + 1} Name:</label>
            <input type="text" id="playerName${i + 1}" placeholder="Enter name" value="Player ${i + 1}" maxlength="20">
        `;
        playerNamesInputs.appendChild(inputDiv);
    }
    
    playerNamesSection.classList.remove('hidden');
    document.getElementById('setupPlayersBtn').disabled = true;
    log('Enter player names and click Start Game');
}

// Initialize Game with custom names
function initGame() {
    const numPlayers = gameState.numPlayers;
    gameState.players = [];
    
    // Create players with custom names
    for (let i = 0; i < numPlayers; i++) {
        const nameInput = document.getElementById(`playerName${i + 1}`);
        const playerName = nameInput.value.trim() || `Player ${i + 1}`;
        
        gameState.players.push({
            id: i + 1,
            name: playerName,
            chips: 1000,
            bet: 0,
            cards: [],
            hand: null,
            hasDrawn: false,
            hasBet: false
        });
    }
    
    // Create dealer
    gameState.dealer = {
        name: 'Dealer',
        chips: 10000,
        cards: [],
        hand: null
    };
    
    renderPlayers();
    changePhase('betting');
    log('Game started with ' + numPlayers + ' players: ' + gameState.players.map(p => p.name).join(', '));
}

// Create and shuffle deck
function createDeck() {
    const deck = [];
    for (let suit in SUITS) {
        for (let value of VALUES) {
            deck.push({
                suit: suit,
                value: value,
                numValue: getCardNumValue(value)
            });
        }
    }
    return shuffleDeck(deck);
}

function shuffleDeck(deck) {
    for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    return deck;
}

function getCardNumValue(value) {
    if (value === 'A') return 1;
    if (value === 'J' || value === 'Q' || value === 'K') return 10;
    return parseInt(value);
}

// Render Players
function renderPlayers() {
    const container = document.getElementById('playersContainer');
    container.innerHTML = '';
    
    gameState.players.forEach((player, index) => {
        const playerBox = document.createElement('div');
        playerBox.className = 'player-box';
        playerBox.id = `player-${player.id}`;
        
        playerBox.innerHTML = `
            <div class="player-header">
                <div class="player-name">${player.name}</div>
                <div class="player-chips">$${player.chips}</div>
            </div>
            <div class="player-bet">Bet: $<span id="player-${player.id}-bet">0</span></div>
            <div id="player-${player.id}-cards" class="card-area"></div>
            <div id="player-${player.id}-result" class="result-display"></div>
        `;
        
        container.appendChild(playerBox);
    });
}

// Render Card
function renderCard(card, faceDown = false) {
    const cardDiv = document.createElement('div');
    cardDiv.className = `card ${faceDown ? 'face-down' : card.suit}`;
    
    if (!faceDown) {
        const suit = SUITS[card.suit];
        cardDiv.innerHTML = `
            <div class="card-top">
                <div class="card-value">${card.value}</div>
                <div class="card-suit">${suit.symbol}</div>
            </div>
            <div class="card-suit" style="font-size: 3em;">${suit.symbol}</div>
            <div class="card-bottom">
                <div class="card-value">${card.value}</div>
                <div class="card-suit">${suit.symbol}</div>
            </div>
        `;
    }
    
    return cardDiv;
}

// Update UI
function updateUI() {
    document.getElementById('pot').textContent = gameState.pot;
    document.getElementById('round').textContent = gameState.round;
    document.getElementById('dealerChips').textContent = gameState.dealer.chips;
    
    // Update player chips and bets
    gameState.players.forEach(player => {
        const chipsEl = document.querySelector(`#player-${player.id} .player-chips`);
        const betEl = document.getElementById(`player-${player.id}-bet`);
        if (chipsEl) chipsEl.textContent = `$${player.chips}`;
        if (betEl) betEl.textContent = player.bet;
    });
}

// Phase Management
function changePhase(newPhase) {
    gameState.phase = newPhase;
    
    // Hide all phase panels
    document.querySelectorAll('.phase-panel').forEach(panel => {
        panel.classList.add('hidden');
    });
    
    // Show/hide main menu button
    const mainMenuBtn = document.getElementById('mainMenuBtn');
    if (newPhase === 'setup') {
        mainMenuBtn.classList.add('hidden');
    } else {
        mainMenuBtn.classList.remove('hidden');
    }
    
    // Show appropriate panel
    switch(newPhase) {
        case 'setup':
            document.getElementById('setupPhase').classList.remove('hidden');
            break;
        case 'betting':
            document.getElementById('bettingPhase').classList.remove('hidden');
            document.getElementById('bettingStatus').textContent = 'Waiting for all players to place bets...';
            break;
        case 'drawing':
            document.getElementById('drawPhase').classList.remove('hidden');
            updateDrawPhaseUI();
            break;
        case 'results':
            document.getElementById('resultsPhase').classList.remove('hidden');
            break;
    }
}

// Betting Phase
function placeBet() {
    const betAmount = parseInt(document.getElementById('betAmount').value);
    
    // Find first player who hasn't bet
    const player = gameState.players.find(p => !p.hasBet);
    
    if (!player) {
        log('All players have already placed bets');
        return;
    }
    
    if (betAmount > player.chips) {
        alert('Insufficient chips!');
        return;
    }
    
    if (betAmount < 10) {
        alert('Minimum bet is $10');
        return;
    }
    
    player.bet = betAmount;
    player.chips -= betAmount;
    player.hasBet = true;
    gameState.pot += betAmount;
    
    log(`${player.name} bet $${betAmount}`);
    updateUI();
    
    // Check if all players have bet
    if (gameState.players.every(p => p.hasBet)) {
        log('All bets placed. Dealing cards...');
        setTimeout(() => dealInitialCards(), 1000);
    } else {
        const remaining = gameState.players.filter(p => !p.hasBet).length;
        document.getElementById('bettingStatus').textContent = 
            `${remaining} player(s) still need to place bets...`;
    }
}

// Deal Initial Cards
function dealInitialCards() {
    gameState.deck = createDeck();
    
    // Deal 2 cards to each player (left to right, face down)
    for (let i = 0; i < 2; i++) {
        gameState.players.forEach(player => {
            const card = gameState.deck.pop();
            player.cards.push(card);
        });
        
        // Deal to dealer
        const dealerCard = gameState.deck.pop();
        gameState.dealer.cards.push(dealerCard);
    }
    
    log('Initial cards dealt (2 cards each, face down)');
    renderAllCards(true);
    
    // Check for auto-wins (8 or 9)
    setTimeout(() => checkAutoWins(), 1000);
}

function renderAllCards(faceDown = false) {
    // Render dealer cards
    const dealerCardsEl = document.getElementById('dealerCards');
    dealerCardsEl.innerHTML = '';
    gameState.dealer.cards.forEach(card => {
        dealerCardsEl.appendChild(renderCard(card, faceDown));
    });
    
    // Render player cards
    gameState.players.forEach(player => {
        const playerCardsEl = document.getElementById(`player-${player.id}-cards`);
        playerCardsEl.innerHTML = '';
        player.cards.forEach(card => {
            playerCardsEl.appendChild(renderCard(card, faceDown));
        });
    });
}

function checkAutoWins() {
    let hasAutoWin = false;
    
    // Check players
    gameState.players.forEach(player => {
        const sum = calculateHandSum(player.cards);
        if (sum === 8 || sum === 9) {
            player.hand = { sum, isAutoWin: true };
            hasAutoWin = true;
            log(`${player.name} has auto-win with ${sum}!`);
        }
    });
    
    // Check dealer
    const dealerSum = calculateHandSum(gameState.dealer.cards);
    if (dealerSum === 8 || dealerSum === 9) {
        gameState.dealer.hand = { sum: dealerSum, isAutoWin: true };
        hasAutoWin = true;
        log(`Dealer has auto-win with ${dealerSum}!`);
    }
    
    if (hasAutoWin) {
        log('Auto-win detected! Revealing cards...');
        renderAllCards(false);
        setTimeout(() => determineWinners(), 2000);
    } else {
        // Start drawing phase
        gameState.currentPlayerIndex = 0;
        changePhase('drawing');
    }
}

function calculateHandSum(cards) {
    return cards.reduce((sum, card) => sum + card.numValue, 0) % 10;
}

// Drawing Phase
function updateDrawPhaseUI() {
    const player = gameState.players[gameState.currentPlayerIndex];
    const sum = calculateHandSum(player.cards);
    
    // Highlight current player
    document.querySelectorAll('.player-box').forEach(box => {
        box.classList.remove('active');
    });
    document.getElementById(`player-${player.id}`).classList.add('active');
    
    // Reveal current player's cards
    const playerCardsEl = document.getElementById(`player-${player.id}-cards`);
    playerCardsEl.innerHTML = '';
    player.cards.forEach(card => {
        playerCardsEl.appendChild(renderCard(card, false));
    });
    
    const drawBtn = document.getElementById('drawCardBtn');
    const standBtn = document.getElementById('standBtn');
    
    if (sum < 4) {
        // Mandatory draw
        document.getElementById('drawInfo').textContent = 
            `${player.name}'s turn - Sum: ${sum} (Mandatory draw - sum < 4)`;
        drawBtn.disabled = false;
        standBtn.disabled = true;
    } else {
        // Optional draw
        document.getElementById('drawInfo').textContent = 
            `${player.name}'s turn - Sum: ${sum} (Optional: Draw or Stand)`;
        drawBtn.disabled = false;
        standBtn.disabled = false;
    }
}

function drawCard() {
    const player = gameState.players[gameState.currentPlayerIndex];
    const card = gameState.deck.pop();
    player.cards.push(card);
    player.hasDrawn = true;
    
    log(`${player.name} drew a card`);
    
    // Re-render player's cards
    const playerCardsEl = document.getElementById(`player-${player.id}-cards`);
    playerCardsEl.innerHTML = '';
    player.cards.forEach(c => {
        playerCardsEl.appendChild(renderCard(c, false));
    });
    
    nextPlayer();
}

function stand() {
    const player = gameState.players[gameState.currentPlayerIndex];
    log(`${player.name} stands`);
    nextPlayer();
}

function nextPlayer() {
    gameState.currentPlayerIndex++;
    
    if (gameState.currentPlayerIndex >= gameState.players.length) {
        // All players done, dealer's turn
        log('All players finished. Dealer\'s turn...');
        setTimeout(() => dealerDraw(), 1500);
    } else {
        updateDrawPhaseUI();
    }
}

// Dealer Draw
function dealerDraw() {
    // Reveal dealer cards
    const dealerCardsEl = document.getElementById('dealerCards');
    dealerCardsEl.innerHTML = '';
    gameState.dealer.cards.forEach(card => {
        dealerCardsEl.appendChild(renderCard(card, false));
    });
    
    const dealerSum = calculateHandSum(gameState.dealer.cards);
    log(`Dealer reveals cards - Sum: ${dealerSum}`);
    
    // Dealer draws if sum < 4 (mandatory) or decides based on strategy
    if (dealerSum < 4) {
        log('Dealer must draw (sum < 4)');
        setTimeout(() => {
            const card = gameState.deck.pop();
            gameState.dealer.cards.push(card);
            dealerCardsEl.appendChild(renderCard(card, false));
            const newSum = calculateHandSum(gameState.dealer.cards);
            log(`Dealer drew a card - New sum: ${newSum}`);
            setTimeout(() => determineWinners(), 2000);
        }, 1500);
    } else {
        // Dealer can choose - simple strategy: draw if sum <= 5
        if (dealerSum <= 5) {
            log('Dealer chooses to draw');
            setTimeout(() => {
                const card = gameState.deck.pop();
                gameState.dealer.cards.push(card);
                dealerCardsEl.appendChild(renderCard(card, false));
                const newSum = calculateHandSum(gameState.dealer.cards);
                log(`Dealer drew a card - New sum: ${newSum}`);
                setTimeout(() => determineWinners(), 2000);
            }, 1500);
        } else {
            log('Dealer stands');
            setTimeout(() => determineWinners(), 2000);
        }
    }
}

// Determine Winners
function determineWinners() {
    const dealerSum = calculateHandSum(gameState.dealer.cards);
    const dealerHighCard = getHighestCard(gameState.dealer.cards);
    
    let resultsHTML = '<h4>Round Results:</h4>';
    
    gameState.players.forEach(player => {
        const playerSum = calculateHandSum(player.cards);
        const playerHighCard = getHighestCard(player.cards);
        
        let result = '';
        let winAmount = 0;
        
        // Compare sums
        if (playerSum > dealerSum) {
            result = 'WIN';
            winAmount = player.bet * 2;
            player.chips += winAmount;
            gameState.dealer.chips -= player.bet;
        } else if (playerSum < dealerSum) {
            result = 'LOSE';
            gameState.dealer.chips += player.bet;
        } else {
            // Same sum - compare high cards
            const comparison = compareCards(playerHighCard, dealerHighCard);
            if (comparison > 0) {
                result = 'WIN (High Card)';
                winAmount = player.bet * 2;
                player.chips += winAmount;
                gameState.dealer.chips -= player.bet;
            } else if (comparison < 0) {
                result = 'LOSE (High Card)';
                gameState.dealer.chips += player.bet;
            } else {
                result = 'PUSH';
                player.chips += player.bet; // Return bet
            }
        }
        
        // Update player result display
        const resultEl = document.getElementById(`player-${player.id}-result`);
        resultEl.textContent = `Sum: ${playerSum} - ${result}`;
        resultEl.className = 'result-display ' + (result.includes('WIN') ? 'win' : result.includes('LOSE') ? 'lose' : 'push');
        
        const playerBox = document.getElementById(`player-${player.id}`);
        playerBox.classList.add(result.includes('WIN') ? 'winner' : result.includes('LOSE') ? 'loser' : '');
        
        resultsHTML += `<div class="result-item">${player.name}: ${result} (Sum: ${playerSum})</div>`;
        log(`${player.name}: ${result} - Sum: ${playerSum}`);
    });
    
    // Update dealer result
    const dealerResultEl = document.getElementById('dealerResult');
    dealerResultEl.textContent = `Dealer Sum: ${dealerSum}`;
    dealerResultEl.className = 'result-display';
    
    document.getElementById('resultsDisplay').innerHTML = resultsHTML;
    gameState.pot = 0;
    updateUI();
    changePhase('results');
}

function getHighestCard(cards) {
    return cards.reduce((highest, card) => {
        if (!highest) return card;
        const comparison = compareCards(card, highest);
        return comparison > 0 ? card : highest;
    }, null);
}

function compareCards(card1, card2) {
    // First compare by value
    if (card1.numValue !== card2.numValue) {
        return card1.numValue - card2.numValue;
    }
    // If same value, compare by suit rank (Spade > Heart > Diamond > Club)
    return SUITS[card1.suit].rank - SUITS[card2.suit].rank;
}

// Next Round
function nextRound() {
    // Reset for next round
    gameState.round++;
    gameState.players.forEach(player => {
        player.cards = [];
        player.hand = null;
        player.hasDrawn = false;
        player.hasBet = false;
        player.bet = 0;
        
        // Remove winner/loser classes
        const playerBox = document.getElementById(`player-${player.id}`);
        playerBox.classList.remove('winner', 'loser', 'active');
        
        // Clear result display
        const resultEl = document.getElementById(`player-${player.id}-result`);
        resultEl.textContent = '';
        resultEl.className = 'result-display';
    });
    
    gameState.dealer.cards = [];
    gameState.dealer.hand = null;
    
    // Clear dealer result
    document.getElementById('dealerResult').textContent = '';
    
    updateUI();
    changePhase('betting');
    log(`--- Round ${gameState.round} started ---`);
}

// Return to Main Menu
function returnToMainMenu() {
    // Confirm action
    if (!confirm('Are you sure you want to return to main menu? Current game progress will be lost.')) {
        return;
    }
    
    // Reset all game state
    gameState = {
        phase: 'setup',
        round: 1,
        pot: 0,
        numPlayers: 3,
        players: [],
        dealer: null,
        deck: [],
        currentPlayerIndex: 0
    };
    
    // Clear UI
    document.getElementById('playersContainer').innerHTML = '';
    document.getElementById('dealerCards').innerHTML = '';
    document.getElementById('dealerResult').textContent = '';
    document.getElementById('playerNamesSection').classList.add('hidden');
    document.getElementById('setupPlayersBtn').disabled = false;
    document.getElementById('numPlayers').value = 3;
    
    // Hide main menu button
    document.getElementById('mainMenuBtn').classList.add('hidden');
    
    // Reset to setup phase
    changePhase('setup');
    updateUI();
    
    // Clear log
    document.getElementById('logContent').innerHTML = '';
    log('Welcome to Shan Koe Mee! Choose number of players and click Setup Players.');
}

// Logging
function log(message) {
    const logContent = document.getElementById('logContent');
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    logContent.insertBefore(entry, logContent.firstChild);
}

// Event Listeners
document.getElementById('setupPlayersBtn').addEventListener('click', setupPlayers);
document.getElementById('startGameBtn').addEventListener('click', initGame);
document.getElementById('placeBetBtn').addEventListener('click', placeBet);
document.getElementById('drawCardBtn').addEventListener('click', drawCard);
document.getElementById('standBtn').addEventListener('click', stand);
document.getElementById('nextRoundBtn').addEventListener('click', nextRound);
document.getElementById('mainMenuBtn').addEventListener('click', returnToMainMenu);
document.getElementById('mainMenuFromResultsBtn').addEventListener('click', returnToMainMenu);

// Initialize
log('Welcome to Shan Koe Mee! Choose number of players and click Setup Players.');

// Made with Bob
