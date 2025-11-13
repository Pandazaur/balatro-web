import { useEffect, useMemo, useState } from "react"
import { useGame } from "../../engine/engine"
import GameCard from "./GameCard"
import type { Card } from "../../engine/Card"
import useHandSelection from "../../engine/useHandSelection"
import useScore from "../../engine/useScore"
import Button from "./ui/Button"
import * as motion from "motion/react-client"


const MAX_CARD_SELECTION_COUNT = 5

export default function BalatroGame() {
    const [selectedCards, setSelectedCards] = useState<Card[]>([])
    const { initialDeck, deck, hand, drawHand, reinitGame } = useGame()
    const [handSort, setHandSort] = useState<'rank' | 'suit'>('rank')
    const { pokerHand } = useHandSelection(selectedCards)
    const { score, getScoreForPokerHand } = useScore()

    useEffect(() => {
        drawHand()
    }, [])

    const displayedHand = useMemo(() => {
        if (handSort === 'rank') {
            return hand.sort((a, b) => b.rank - a.rank)
        }
        return hand.sort((a, b) => b.suit.localeCompare(a.suit))
    }, [hand, handSort])

    const reinit = () => {
        setSelectedCards([])
        reinitGame()
    }

    const toggleCardSelection = (card: Card) => {
        if (selectedCards.includes(card)) {
            setSelectedCards(selectedCards.filter(selectedCard => selectedCard.id !== card.id))
        } else if (selectedCards.length < MAX_CARD_SELECTION_COUNT) {
            setSelectedCards([...selectedCards, card])
        }
    }

    const discardSelection = () => {
        
    }

    return (
        <div className="flex h-screen gap-4 bg-green-900">
            <aside className="w-1/4 h-full p-4 flex flex-col gap-6 bg-neutral-600 text-white">
                <div className="bg-orange-500 text-center">
                    <h1>SMALL BLIND</h1>
                </div>
                <div>
                    Score at least: <span className="text-xl font-bold">XXXX</span>
                </div>
                <div>
                    <h2>Round score:</h2>
                    <div className="text-xl font-bold">{score}</div>
                </div>
                <div className="text-center bg-black/50 p-4">
                    <h1 className="text-xl font-bold h-12">{pokerHand}</h1>
                    <div className="flex gap-4 items-center">
                        <div className="bg-blue-700 p-4 text-white rounded-lg flex-1">
                            {pokerHand ? getScoreForPokerHand(pokerHand).chips : 0}
                        </div>
                        x
                        <div className="bg-red-500 p-4 text-white rounded-lg flex-1">
                            {pokerHand ? getScoreForPokerHand(pokerHand).mult : 0}
                        </div>
                    </div>
                </div>
            </aside>
            {/* BOARD */}
            <div id="board" className="py-4 flex-1 flex flex-col justify-between">
                <div className="flex gap-6">
                    <div id="jokers" className="bg-black/10 p-4 flex-1">
                        Jokers
                    </div>
                    <div id="consumables" className="bg-black/10 p-4">
                        Tarot/Planet
                    </div>
                </div>
                <div className="flex flex-wrap gap-10">
                    <div id="hand">
                        <div className="flex flex-wrap justify-center gap-2">
                            {
                                displayedHand.map(card => 
                                    <motion.div 
                                        key={card.id} 
                                        layout 
                                        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
                                    >
                                        <GameCard 
                                            card={card} 
                                            isSelectable
                                            isSelected={selectedCards.some(selectedCard => selectedCard.id === card.id)}
                                            onSelect={card => toggleCardSelection(card)}
                                        />
                                    </motion.div>
                                )
                            }
                        </div>
                        <div id="hand-actions" className="flex flex-wrap justify-center gap-6 py-6">
                            <Button variant="blue">Play hand</Button>
                            <div className="border-2 border-white p-4 text-center rounded-xl text-white">
                                <p className="mb-2">Sort hand</p>
                                <div className="flex flex-wrap gap-4">
                                    <Button variant="orange" size="small" onClick={() => setHandSort('rank')}>Rank</Button>
                                    <Button variant="orange" size="small" onClick={() => setHandSort('suit')}>Suit</Button>
                                </div>
                            </div>
                            <Button variant="red" onClick={discardSelection}>Discard</Button>
                        </div>
                    </div>
                    <div>
                        <div className="bg-cyan-800 rounded text-white p-2">
                            Deck: {deck.length} / {initialDeck.length}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}