import clsx from "clsx"
import type { ButtonHTMLAttributes, PropsWithChildren } from "react"

type Props = PropsWithChildren<{
    variant: 'blue' | 'red' | 'orange'
    size?: 'default' | 'small'
} & ButtonHTMLAttributes<unknown>>

export default function Button(props: Props) {
    const { variant, size, ...buttonAttrs } = props
    return (
        <button 
            className={
                clsx(
                    'p-4 rounded-lg text-white cursor-pointer transition-all duration-100 active:scale-105',
                    size === 'small' &&  'px-3 py-2 text-xs' ,
                    variant === 'blue' && 'bg-blue-500 hover:bg-blue-600',
                    variant === 'red' && 'bg-red-500 hover:bg-red-600',
                    variant === 'orange' && 'bg-orange-500 hover:bg-orange-600',
                )
            }
            {...buttonAttrs}
        >
            {props.children}
        </button>
    )
}