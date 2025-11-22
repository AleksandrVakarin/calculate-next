import React from "react"
import { ClearButton } from "../ClearButton"
import { Input } from "../ui/Input"

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
    lable?: string
    className?: string
}

export const CalcInput: React.FC<Props> = ({ lable, className, value, onChange }) => {
    const onClickClear = () => {
        if (onChange) {
            onChange({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
        }
    }
    

    return (
        <div className={className}>
            {lable && (
                <p className="font-medium mb-2">
                    {lable}
                </p>
            )}
            <div className="relative">
                <Input 
                    className="text-sm sm:text-lg" 
                    value={value} 
                    onChange={onChange}
                />
                {value && <ClearButton onClick={onClickClear} />}
            </div>
        </div>
    )
}