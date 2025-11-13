import clsx from "clsx"
import { Card } from "../../engine/Card"

type Props = {
    card: Card
} & ({
    isSelectable: true
    isSelected?: boolean
    onSelect: (card: Card) => unknown
} | {
    isSelectable?: false
    isSelected?: never
    onSelect?: never
})


export default function GameCard(props: Props) {
    const getColorClass = () => {
        switch(props.card.suit) {
            case 'diamond':
                return 'text-orange-400'
            case 'heart':
                return 'text-red-500'
            case 'club':
                return 'text-blue-800'
            default:
                return 'text-black'
        }
    }

    const getSuitSymbol = () => {
        switch(props.card.suit) {
            case 'club':
                return '♣'
            case 'diamond':
                return '♦'
            case 'heart':
                return '♥'
            case 'spade':
                return '♠'
        }
    }

    return (
        <button
            onClick={() => props.onSelect?.(props.card)}
            className={
                clsx(
                    `bg-white w-16 p-4 rounded-md border border-grey-400 text-center font-bold inline-block transition-all duration-200`,
                    props.isSelected && "-translate-y-4 scale-105",
                    props.isSelectable && !props.isSelected && "cursor-pointer hover:-translate-y-1",
                    getColorClass()
                )
            }
        >
            <div>{props.card.rank}</div>
            <div className="text-2xl">{getSuitSymbol()}</div>
        </button>
    )
}