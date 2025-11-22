// Emojis für 12 Paare
const emojis = ['🐶','🐱','🐰','🦊','🐻','🐼','🦁','🐸','🐨','🦄','🐙','🐢'];
let cardEmojis = [...emojis, ...emojis];

// Shuffle-Funktion
function shuffle(array){
  return array.sort(() => Math.random() - 0.5);
}

// DOM-Elemente
const board = document.getElementById('board');
const message = document.getElementById('message');
const effects = document.getElementById('effects');
const sparkleSound = document.getElementById('sparkleSound');
const winSound = document.getElementById('winSound');

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
const totalPairs = emojis.length;

// Karten erzeugen
function createBoard(){
  shuffle(cardEmojis).forEach(emoji => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.emoji = emoji;
    card.textContent = '';
    board.appendChild(card);

    card.addEventListener('click', flipCard);
  });
}

// Karte umdrehen
function flipCard(){
    if(lockBoard) return;
    if(this === firstCard) return;
    if(this.dataset.matched === 'true') return; // schon gematcht

    this.textContent = this.dataset.emoji;
    this.classList.add('flipped');

    if(!firstCard){
        firstCard = this;
        return;
    }

    secondCard = this;
    checkMatch();
}

// Prüfen auf Paar
function checkMatch(){
    if(firstCard.dataset.emoji === secondCard.dataset.emoji){
        message.textContent = "Richtig! 🎉";

        firstCard.dataset.matched = 'true';
        secondCard.dataset.matched = 'true';

        spawnEffect(firstCard);
        spawnEffect(secondCard);

        matchedPairs++; // nur einmal erhöhen
        resetTurn(true);

        if(matchedPairs === totalPairs){
            message.textContent = "Gewonnen! ✨💖";
            startRainEffect();
        }

    } else {
        message.textContent = "Falsch 😢";
        lockBoard = true;

        setTimeout(() => {
            firstCard.textContent = '';
            secondCard.textContent = '';
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');
            resetTurn(false);
        }, 1000);
    }
}

// Herzchen/Sternchen-Effekt bei Treffer
function spawnEffect(card){
    const cardRect = card.getBoundingClientRect();
    const containerRect = board.getBoundingClientRect(); // BOARD als Referenz

    const effectCount = 3; // dezent bei Paaren
    for(let i = 0; i < effectCount; i++){
        const effect = document.createElement('div');
        effect.classList.add('effect');
        effect.textContent = Math.random() < 0.5 ? '💖' : '⭐';

        // Position relativ zum Board
        const offsetX = (Math.random() - 0.5) * cardRect.width;
        const offsetY = (Math.random() - 0.5) * cardRect.height;
        effect.style.left = (cardRect.left - containerRect.left + cardRect.width/2 + offsetX) + 'px';
        effect.style.top  = (cardRect.top - containerRect.top + cardRect.height/2 + offsetY) + 'px';

        effect.style.fontSize = (12 + Math.random() * 10) + 'px';
        effect.style.animationDuration = (0.6 + Math.random() * 0.5) + 's';
        effect.style.animationDelay = Math.random() * 0.1 + 's';

        effects.appendChild(effect);
        setTimeout(() => effect.remove(), 800);
    }
}


// Sieg: Glitzer-/Herzchenregen
function startRainEffect(){
    const containerRect = board.getBoundingClientRect(); // BOARD als Referenz
    const count = window.innerWidth < 500 ? 60 : 120;

    for(let i=0; i<count; i++){
        const effect = document.createElement('div');
        effect.classList.add('rain-effect');
        effect.textContent = Math.random() < 0.5 ? '💖' : '⭐';

        // Position relativ zum Board
        effect.style.left = Math.random() * containerRect.width + 'px';
        effect.style.top  = -50 + 'px';

        effect.style.fontSize = (15 + Math.random() * 30) + 'px';
        effect.style.animationDuration = (1.5 + Math.random()*2) + 's';
        effect.style.animationDelay = Math.random() * 1.5 + 's';

        effects.appendChild(effect);
        setTimeout(() => effect.remove(), 3500);
    }
}

// Turn zurücksetzen
function resetTurn(match){
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}

// Spiel starten
createBoard();

// Restart-Funktion
function restartGame(){
  // Spielfeld leeren
  board.innerHTML = '';
  // Meldung zurücksetzen
  message.textContent = 'Finde alle Paare!';
  // Effekte entfernen
  effects.innerHTML = '';
  // Zähler zurücksetzen
  matchedPairs = 0;
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  // Neues Spiel erstellen
  createBoard();
}

// Button-Event
const restartBtn = document.getElementById('restartBtn');
restartBtn.addEventListener('click', restartGame);

function flipCard(){
    if(lockBoard) return;
    if(this === firstCard) return;
    if(this.dataset.matched === 'true') return; // schon gematcht, ignorieren

    this.textContent = this.dataset.emoji;
    this.classList.add('flipped');

    if(!firstCard){
        firstCard = this;
        return;
    }

    secondCard = this;
    checkMatch();
}