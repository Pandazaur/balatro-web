export const PokerHands = {
    FlushFive: "FlushFive",
    FlushHouse: "FlushHouse",
    FiveOfAKind: "FiveOfAKind",
    StraightFlush: "StraightFlush",
    FourOfAKind: "FourOfAKind",
    FullHouse: "FullHouse",
    Flush: "Flush",
    Straight: "Straight",
    ThreeOfAKind: "ThreeOfAKind",
    TwoPair: "TwoPair",
    Pair: "Pair",
    HighCard: "HighCard"
} as const

const handTypeInitialInfos = {
    level: 1,
    playedCount: 0
} 

export const initialScorePokerHand: Record<keyof typeof PokerHands, { chips: number, mult: number, level: number, playedCount: number }> = {
    [PokerHands.FlushFive]: { chips: 160, mult: 16, ...handTypeInitialInfos },
    [PokerHands.FlushHouse]: { chips: 140, mult: 14, ...handTypeInitialInfos },
    [PokerHands.FiveOfAKind]: { chips: 120, mult: 12, ...handTypeInitialInfos },
    [PokerHands.StraightFlush]: { chips: 100, mult: 8, ...handTypeInitialInfos },
    [PokerHands.FourOfAKind]: { chips: 60, mult: 7, ...handTypeInitialInfos },
    [PokerHands.FullHouse]: { chips: 40, mult: 4, ...handTypeInitialInfos },
    [PokerHands.Flush]: { chips: 35, mult: 4, ...handTypeInitialInfos },
    [PokerHands.Straight]: { chips: 30, mult: 4, ...handTypeInitialInfos },
    [PokerHands.ThreeOfAKind]: { chips: 30, mult: 3, ...handTypeInitialInfos },
    [PokerHands.TwoPair]: { chips: 20, mult: 2, ...handTypeInitialInfos },
    [PokerHands.Pair]: { chips: 10, mult: 2, ...handTypeInitialInfos },
    [PokerHands.HighCard]: { chips: 5, mult: 1, ...handTypeInitialInfos },
} as const