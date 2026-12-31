import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { Blackjack } = require('../TP_2/js/blackjack_object.js');

const cards = (...values) => values.map((n) => ({ n, suit: 'hearts' }));

test('the deck has 52 different cards', () => {
    const { deck } = new Blackjack();
    assert.equal(new Set(deck.map((card) => `${card.n}-${card.suit}`)).size, 52);
});

test('face cards are worth 10 and aces 11 or 1', () => {
    const game = new Blackjack();
    assert.equal(game.getCardsValue(cards(11, 12)), 20);
    assert.equal(game.getCardsValue(cards(1, 13)), 21);
    assert.equal(game.getCardsValue(cards(1, 13, 9)), 20);
    assert.equal(game.getCardsValue(cards(1, 1, 1)), 23);
});

function play(player, dealer, dealerTurn = true) {
    const game = new Blackjack();
    game.playerCards = cards(...player);
    game.dealerCards = cards(...dealer);
    game.setDealerTurn(dealerTurn);
    return game.getGameState();
}

test('detects every result of the game', () => {
    assert.ok(play([10, 10, 5], [10], false).playerWon);
    assert.ok(play([10, 10, 6], [10], false).playerBusted);
    assert.ok(play([10, 10], [10, 10, 6]).dealerBusted);
    assert.ok(play([10, 10], [10, 10, 2]).dealerWon);
    assert.ok(play([10, 10, 4], [10, 10, 2]).playerWon);
    assert.ok(play([10, 10, 2], [10, 10, 2]).draw);
    assert.equal(play([10, 10], [10, 9]).gameEnded, false);
});
