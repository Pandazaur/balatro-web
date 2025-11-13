import { shuffleArray } from "./utils";

export type Rank = typeof rank[keyof typeof rank];
export type Suit = typeof suit[keyof typeof suit];
export type Deck = Card[];

export const suit = {
    CLUB: "club",
    DIAMOND: "diamond",
    HEART: "heart",
    SPADE: "spade"
} as const;

export const rank = {
    ACE: 1,
    TWO: 2,
    THREE: 3,
    FOUR: 4,
    FIVE: 5,
    SIX: 6,
    SEVEN: 7,
    EIGHT: 8,
    NINE: 9,
    TEN: 10,
    JACK: 11,
    QUEEN: 12,
    KING: 13,
} as const;


export class Card {
    private _id: string
    private _suit: Suit
    private _rank: Rank

    // chips ?

    constructor(suit: Suit, rank: Rank) {
        this._id = `${suit}-${rank}-${Math.random()}`
        this._suit = suit
        this._rank = rank
    }

    get id() {
        return this._id
    }

    get suit() {
        return this._suit
    }

    get rank() {
        return this._rank
    }
}


export function createInitialDeck(shouldShuffle = false): Deck {
    const deck: Deck = []

    for (const color of Object.values(suit)) {
        for (const cardRank of Object.values(rank)) {
            deck.push(new Card(color, cardRank))
        }
    }

    if (shouldShuffle) {
        return shuffleArray(deck)
    }

    return deck
}

