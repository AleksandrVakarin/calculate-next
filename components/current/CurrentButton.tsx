'use client'
import React from "react"
import { AlignRight, ArrowRight } from "lucide-react"
import Link from "next/link"
import { Button } from "../ui/Button"

interface Props {
    header: string
    href: string
    title?: string
    onclick?: () => void
    className?: string
}

export const CurrentButton: React.FC<Props> = ({ header, href, title, onclick, className }) => {
    
    return (
        <div className={`inline-flex gap-1 p-1 rounded-2xl w-[300px] mb-4 ${className || ''}`}>
            <Link href={href}>
                <p>{header}</p>
                <Button 
                    onClick={onclick}
                    className={`
                        w-[100px] text-[12px] p-1 h-[30px]
                        xl:w-[130px] xl:text-[18px] xl:p-3 xl:h-[40px]
                        lg:w-[120px] lg:text-[16px] lg:p-3 lg:h-[40px]
                        md:w-[120px] md:text-[16px] md:p-3 md:h-[40px]
                        sm:w-[100px] sm:text-[12px] sm:p-1 sm:h-[30px]
                        ${className || ''}
                    `}
                >
                    <b>{title}</b>
                    <span className="h-full w-[1px] bg-white/30 mx-3"/>
                    <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
                        <AlignRight size={16} className="h-4 w-4 relative" strokeWidth={2} />
                    </div>
                    <ArrowRight className="w-5 absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
                </Button>
            </Link>
        </div>
    )
}