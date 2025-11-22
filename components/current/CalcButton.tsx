import React from "react";
import { ArrowRight, Calculator } from "lucide-react";
import { Button } from "../ui/Button";

interface Props {
    onClick?: () => void;
    loading?: boolean;
    title: string;
    className?: string;
}

export const CalcButton: React.FC<Props> = ({ onClick, loading, title, className }) => {
    // Функция для объединения классов
    const cn = (...classes: (string | undefined)[]) => {
        return classes.filter(Boolean).join(' ');
    };

    return (
        <Button
            onClick={onClick}
            disabled={loading}
            className={cn(
                "group relative flex items-center justify-center",
                "font-semibold",
                "rounded-lg transition-all duration-300",
                "w-[90px] text-[12px] p-1 h-[30px]",
                "xl:w-[140px] xl:text-[18px] xl:p-3 xl:h-[40px]",
                "lg:w-[130px] lg:text-[16px] lg:p-3 lg:h-[40px]",
                "md:w-[120px] md:text-[16px] md:p-3 md:h-[40px]",
                "sm:w-[90px] sm:text-[12px] sm:p-1 sm:h-[30px]",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                className
            )}
        >
            <b className="relative left-2">{title}</b>
            <span className="h-full w-[1px] bg-white/30 mx-3" />
            <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
                <Calculator 
                    size={16} 
                    className="h-4 w-4 relative right-2" 
                    strokeWidth={2} 
                />
            </div>
            <ArrowRight 
                className="w-5 absolute right-4 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" 
            />
        </Button>
    );
};