import { useState } from "react"
import type { Card } from "./Card"
import { initialScorePokerHand, type PokerHands } from "./data/HandTypes"
import type PlanetCard from "./PlanetCard"

export default function useScore() {
    const [score, setScore] = useState(0)
    const [handsPoints, setHandsPoints] = useState({...initialScorePokerHand})

    const getScoreForPokerHand = (pokerHand: keyof typeof PokerHands) => {
        return initialScorePokerHand[pokerHand]
    }

    const improvePokerHand = (pokerHand: keyof typeof PokerHands, planetCard: PlanetCard) => {
        const newHandsPoints = { ...handsPoints }

        newHandsPoints[pokerHand].chips += planetCard.chips
        newHandsPoints[pokerHand].mult += planetCard.mult
        newHandsPoints[pokerHand].level += 1

        setHandsPoints(newHandsPoints)
    }

    return {
        score,
        improvePokerHand,
        getScoreForPokerHand
    }
}