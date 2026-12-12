const emojis = ['🍎', '🍌', '🍇', '🍉', '🍓', '🍒', '🥝', '🍍'];
let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let lockBoard = false;

const board = document.getElementById('board');
const movesDisplay = document.getElementById('moves');
const restartBtn = document.getElementById('restartBtn');

function startGame() {
    board.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    lockBoard = false;
    movesDisplay.textContent = moves;

    cards = [...emojis, ...emojis];
    cards.sort(() => Math.random() - 0.5);

    cards.forEach((emoji) => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.emoji = emoji;
        card.textContent = '?';
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === flippedCards[0]) return;
    if (this.classList.contains('matched')) return;

    this.classList.add('flipped');
    this.textContent = this.dataset.emoji;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const isMatch = card1.dataset.emoji === card2.dataset.emoji;

    if (isMatch) {
        card1.classList.add('matched');
        card2.classList.add('matched');
        flippedCards = [];
        matchedPairs++;

        if (matchedPairs === emojis.length) {
            setTimeout(() => {
                alert(`Tabriklaymiz! Siz ${moves} ta urinishda g'olib bo'ldingiz!`);
            }, 300);
        }
    } else {
        lockBoard = true;
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '?';
            card2.textContent = '?';
            flippedCards = [];
            lockBoard = false;
        }, 800);
    }
}

restartBtn.addEventListener('click', startGame);

startGame();
