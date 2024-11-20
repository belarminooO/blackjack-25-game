let game = null;

function debug(obj) {
    document.getElementById('debug').innerHTML = JSON.stringify(obj);
}

function buttonsInitialization() {
    document.getElementById('card').disabled = false;
    document.getElementById('stand').disabled = false;
    document.getElementById('new_game').disabled = true;
}

function finalizeButtons() {
    document.getElementById('card').disabled = true;
    document.getElementById('stand').disabled = true;
    document.getElementById('new_game').disabled = false;
}

function clearPage() {
    document.getElementById('dealer').innerHTML = '';
    document.getElementById('player').innerHTML = '';
    document.getElementById('game_status').innerHTML = '';
    document.getElementById('debug').innerHTML = '';
}

function newGame() {
    clearPage();
    game = new Blackjack();

    game.playerMove();
    game.dealerMove();
    game.dealerMove(); // Segunda carta do dealer virada para baixo (mostrar "X")

    buttonsInitialization();
    updatePlayer(game.getGameState());
    updateDealer(game.getGameState());
}

function finalScore(state) {
    let statusMessage = "";

    if (state.playerWon) {
        statusMessage = "Player wins!";
    } else if (state.dealerWon) {
        statusMessage = "Dealer wins!";
    } else if (state.playerBusted) {
        statusMessage = "Player busted!";
    } else if (state.dealerBusted) {
        statusMessage = "Dealer busted!";
    } else if (state.draw) {
        statusMessage = "It's a draw!";
    }

    document.getElementById('game_status').innerHTML = statusMessage;
}

function updateDealer(state) {
    let dealerCards = game.getDealerCards();
    let dealerDisplay = document.getElementById('dealer');
    dealerDisplay.innerHTML = ''; // Limpa o display anterior

    let dealerPoints;

    // Calcula a pontuação do dealer, excluindo a carta virada para baixo se o jogo não terminou
    if (!state.gameEnded) {
        dealerPoints = game.getCardsValue([dealerCards[0]]); // Somente a primeira carta
    } else {
        dealerPoints = game.getCardsValue(dealerCards); // Pontuação completa se o jogo terminou
    }

    // Exibe as cartas do dealer, com a segunda carta virada para baixo se o jogo não terminou
    dealerCards.forEach((card, idx) => {
        if (idx === 1 && !state.gameEnded) {
            let backCardImg = document.createElement('img');
            backCardImg.src = 'img/png/card_back.png'; // Caminho para a imagem da parte de trás da carta
            backCardImg.alt = 'Card Back';
            backCardImg.classList.add('card-image');
            dealerDisplay.appendChild(backCardImg);
        } else {
            printCard(dealerDisplay, card);
        }
    });

    // Atualiza a pontuação exibida do dealer
    document.getElementById('dealer_points').innerText = dealerPoints;

    if (state.gameEnded) {
        finalScore(state); // Atualiza o status final do jogo
        finalizeButtons(); // Desativa os botões
    }
}


function updatePlayer(state) {
    let playerCards = game.getPlayerCards();
    let playerDisplay = document.getElementById('player');
    playerDisplay.innerHTML = ''; // Limpa o display anterior

    playerCards.forEach((card) => {
        printCard(playerDisplay, card);
    });

    // Atualiza a pontuação do jogador
    document.getElementById('player_points').innerText = game.getCardsValue(playerCards);

    if (state.gameEnded) {
        finalScore(state);
        finalizeButtons();
    }
}


function dealerNewCard() {
    let state = game.dealerMove();
    updateDealer(state);
    return state;
}

function playerNewCard() {
    let state = game.playerMove();
    updatePlayer(state);
    return state;
}

function dealerFinish() {
    game.setDealerTurn(true);
    let state = game.getGameState();

    while (!state.gameEnded) {
        state = dealerNewCard();
   
        updateDealer(state);  // Ensure final update of dealer's hand once the dealer finishes
    }
}    

function printCard(container, card) {
    let cardValue = card.n;
    let cardName;


    if (cardValue === 1) {
        cardName = "ace";
    } else if (cardValue === 11) {
        cardName = "jack";
    } else if (cardValue === 12) {
        cardName = "queen";
    } else if (cardValue === 13) {
        cardName = "king";
    } else {
        cardName = cardValue; // Use the number directly for cards 2-10
    }

    let cardImg = document.createElement('img');
    cardImg.src = `img/png/${cardName}_of_${card.suit}.png`; // Adjust path as necessary
    cardImg.alt = `${cardName} of ${card.suit}`;
    cardImg.classList.add('card-image');
    container.appendChild(cardImg);
}





