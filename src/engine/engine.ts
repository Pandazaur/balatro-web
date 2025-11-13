import { useEffect, useRef, useState } from "react";
import { Card, createInitialDeck, type Deck } from "./Card";

const MAX_HAND_CARD_COUNT = 7

export function useGame() {
    const initialDeck = useRef<Deck>(createInitialDeck(true)) 
    const [deck, setDeck] = useState<Deck>([...initialDeck.current])
    const [hand, setHand] = useState<Card[]>([])

    const reinitGame = () => {
        initialDeck.current = createInitialDeck(true)
        setDeck([...initialDeck.current])
        setHand([])
    }
    
    const drawHand = () => {    
        const drawnCards = [...deck].splice(0, MAX_HAND_CARD_COUNT - hand.length)
        setHand([...hand, ...drawnCards])
        removeCardsFromDeck(drawnCards)
    }

    const removeCardsFromDeck = (cards: Card[]) => {
        const currentDeck = deck.slice()
        
        for (const cardToRemove of cards) {
            const indexToRemove = currentDeck.findIndex(card => card.id === cardToRemove.id)
            currentDeck.splice(indexToRemove, 1)
        }

        setDeck(currentDeck)
    }


    return { initialDeck: initialDeck.current, deck, hand, drawHand, reinitGame }
}