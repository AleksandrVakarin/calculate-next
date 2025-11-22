'use client'
import React from "react"

interface ButtonProps {
    children: React.ReactNode
    onClick?: () => void
    className?: string
    type?: "button" | "submit" | "reset"
    disabled?: boolean
}

export const Button: React.FC<ButtonProps> = ({ 
    children, 
    onClick, 
    className, 
    type = "button",
    disabled = false 
}) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`
                group relative flex items-center justify-center
                bg-yellow-400 hover:bg-yellow-500 text-black font-semibold
                rounded-lg transition-all duration-300
                disabled:opacity-50 disabled:cursor-not-allowed
                ${className || ''}
            `}
        >
            {children}
        </button>
    )
}