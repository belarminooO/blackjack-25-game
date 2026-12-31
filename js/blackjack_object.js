class Blackjack {
    static MAX_POINTS = 25;
    static DEALER_MAX_TURN_POINTS = 21;

    constructor() {
        this.dealerCards = [];
        this.playerCards = [];
        this.dealerTurn = false;

        this.state = {
            gameEnded: false,
            playerWon: false,
            dealerWon: false,
            playerBusted: false,
            dealerBusted: false,
            draw: false
        };

        this.deck = this.shuffle(this.newDeck());
    }

    newDeck() {

        let newDeck = [];
        const suits = ['hearts', 'diamonds', 'clubs', 'spades'];

        for(let suit of suits){
            for(let i = 1;  i <= 13; i++){
                newDeck.push({n: i, suit: suit });
            }
        }

        return newDeck;
    }

    shuffle(deck) {
        let shuffledDeck = [];
        while (deck.length > 0) {
            const randomIndex = Math.floor(Math.random() * deck.length);
            shuffledDeck.push(deck[randomIndex]);
            deck.splice(randomIndex, 1);
        }
        return shuffledDeck;
    }

    getCardsValue(cards) {
        let total = 0;
        let numAces = 0;

        for(let i = 0; i < cards.length; i++){
            let valor = cards[i].n;
            if(valor > 1 && valor <= 10){
                total += valor;
            }
            else if(valor > 10){
                total += 10;
            }
            else if(valor == 1){
                numAces += 1
                total += 11;
            }
        }

        while(total > 25 && numAces > 0){
        
            total -= 10;
            numAces -= 1;
        }

        return total;
    }

    dealerMove() {
        this.dealerCards.push(this.deck.pop());
        return this.getGameState();
    }

    playerMove() {
        this.playerCards.push(this.deck.pop());
        return this.getGameState();
    }

    getGameState() {
        let playerValue = this.getCardsValue(this.playerCards);
        let dealerValue = this.getCardsValue(this.dealerCards);
    
        // Check if player busted

        if (playerValue > Blackjack.MAX_POINTS) {
            this.state.gameEnded = true;
            this.state.playerBusted = true;
    
        // Check if player has exactly max points
        } else if (playerValue === Blackjack.MAX_POINTS) {
            this.state.gameEnded = true;
            this.state.playerWon = true;
    
        // Dealer's turn logic
        } else if (this.dealerTurn) {
            
            // Check if dealer busted
            if (dealerValue > Blackjack.MAX_POINTS) {
                this.state.gameEnded = true;
                this.state.dealerBusted = true;
    
            // Check if dealer has at least the minimum points to stop and dealer's score >= player's score
            } else if (dealerValue >= Blackjack.DEALER_MAX_TURN_POINTS) {
                this.state.gameEnded = true;
    
                // Determine if it's a draw, dealer win, or player win
                if (dealerValue > playerValue) {
                    this.state.dealerWon = true;
                } else if (dealerValue < playerValue) {
                    this.state.playerWon = true;
                } else {
                    // If scores are equal, it's a draw
                    this.state.draw =true;
                }
            }
        }
    
        return this.state;
    }
    

    getDealerCards() {
        return this.dealerCards;
    }

    getPlayerCards() {
        return this.playerCards;
    }

    setDealerTurn(turn) {
        this.dealerTurn = turn;
    }
}

// Permite usar a classe nos testes (node --test), sem afetar o browser
if (typeof module !== 'undefined') {
    module.exports = { Blackjack };
}
