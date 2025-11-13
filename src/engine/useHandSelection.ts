import { useMemo } from "react";
import type { Card } from "./Card";
import { PokerHands } from "./data/HandTypes";

export default function useHandSelection(hand: Card[]) {
    const sortedCardsByRank = hand.toSorted((a,b) => a.rank - b.rank)
    const differentSuitsInHand = new Set([...hand.map(card => card.suit)])

    const cardsRankObject = useMemo(() => {
        return hand.reduce((cardObject, card) => {
            if (!cardObject[card.rank]) {
                cardObject[card.rank] = []
            }

            cardObject[card.rank].push(card)

            return cardObject
        }, {} as Record<Card['rank'], Card[]>)
    }, [hand])

    const cardsSuitObject = useMemo(() => {
        return hand.reduce((cardObject, card) => {
            if (!cardObject[card.suit]) {
                cardObject[card.suit] = []
            }

            cardObject[card.suit].push(card)

            return cardObject
        }, {} as Record<Card['suit'], Card[]>)
    }, [hand])

    const checkSomeOfAKind = (amount: number) => {
        for (const [_, cards] of Object.entries(cardsRankObject)) {
            if (cards.length === amount) {
                return true
            }
        }

        return false
    }

    const checkStraight = () => {
        let previousCard: Card['rank'] = sortedCardsByRank[0].rank

        if (hand.length < 5) {
            return false
        }

        for (let i = 1; i < sortedCardsByRank.length; i++) {
            if (previousCard === null) {
                previousCard = sortedCardsByRank[i].rank
            } else {
                if (sortedCardsByRank[i].rank - previousCard !== 1) {
                    return false
                }

                previousCard = sortedCardsByRank[i].rank
            }
        }

        return true
    }

    const checkStraightFlush = () => {
        if (differentSuitsInHand.size !== 1) {
            return false
        }

        return checkStraight()
    }

    const checkFiveOfAKind = () => {
        return checkSomeOfAKind(5)
    }

    const checkFourOfKind = () => {
        return checkSomeOfAKind(4)
    }

    const checkThreeOfKind = () => {
        return checkSomeOfAKind(3)
    }

    const checkFullHouse = () => {
        let hasPair = false
        let hasThreeOfAKind = false
        
        for (const [_, cards] of Object.entries(cardsRankObject)) {
            if (cards.length === 3) {
                hasThreeOfAKind = true
            } else if (cards.length === 2) {
                hasPair = true
            }
        }

        return hasPair && hasThreeOfAKind
    }
    
    const checkFlush = () => {
        for (const [_, cards] of Object.entries(cardsSuitObject)) {
            if (cards.length === 5) {
                return true
            }
        }

        return false
    }

    const checkTwoPairs = () => {
        let pairs = 0

        for (const [_, cards] of Object.entries(cardsRankObject)) {
            if (cards.length === 2) {
                pairs++
            }
        }

        return pairs === 2
    }

    const checkPair = () => {
        return checkSomeOfAKind(2)
    }

    const pokerHand = useMemo<keyof typeof PokerHands | null>(() => {
        if (!hand.length) {
            return null
        }

        if (checkStraightFlush()) {
            return PokerHands.StraightFlush
        }

        if (checkFiveOfAKind()) {
            return PokerHands.FiveOfAKind
        }

        if (checkFourOfKind()) {
            return PokerHands.FourOfAKind
        }

        if (checkFullHouse()) {
            return PokerHands.FullHouse
        }

        if (checkFlush()) {
            return PokerHands.Flush
        }

        if (checkStraight()) {
            return PokerHands.Straight
        }

        if (checkThreeOfKind()) {
            return PokerHands.ThreeOfAKind
        }

        if (checkTwoPairs()) {
            return PokerHands.TwoPair
        }

        if (checkPair()) {
            return PokerHands.Pair
        }

        return PokerHands.HighCard
    }, [hand])

    return { pokerHand }
}