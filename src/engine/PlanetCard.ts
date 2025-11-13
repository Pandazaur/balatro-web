import { PokerHands } from "./data/HandTypes"

export const additionalScore: Record<keyof typeof PokerHands, { chips: number, mult: number }> = {
    [PokerHands.FlushFive]: { chips: 50, mult: 3 },
    [PokerHands.FlushHouse]: { chips: 40, mult: 4 },
    [PokerHands.FiveOfAKind]: { chips: 35, mult: 3 },
    [PokerHands.StraightFlush]: { chips: 40, mult: 4 },
    [PokerHands.FourOfAKind]: { chips: 30, mult: 3 },
    [PokerHands.FullHouse]: { chips: 25, mult: 2 },
    [PokerHands.Flush]: { chips: 15, mult: 2 },
    [PokerHands.Straight]: { chips: 30, mult: 3 },
    [PokerHands.ThreeOfAKind]: { chips: 20, mult: 2 },
    [PokerHands.TwoPair]: { chips: 20, mult: 1 },
    [PokerHands.Pair]: { chips: 15, mult: 1 },
    [PokerHands.HighCard]: { chips: 10, mult: 1 },
} as const

export default class PlanetCard {
    private _pokerHand: keyof typeof PokerHands
    private _chips: number
    private _mult: number

    constructor(pokerHand: keyof typeof PokerHands) {
        this._pokerHand = pokerHand
        this._chips = additionalScore[pokerHand].chips
        this._mult = additionalScore[pokerHand].mult
    }

    public get pokerHand() {
        return this._pokerHand
    }

    public get chips() {
        return this._chips
    }

    public get mult() {
        return this._mult
    }
}