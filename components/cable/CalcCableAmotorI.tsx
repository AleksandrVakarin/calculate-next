'use client'
import React, { useState } from "react"
import { CalcInput } from "../current/CalcInput"
import { CalcButton } from "../current/CalcButton"
import { WhiteBlock } from "../WhiteBlock"
import { Skeleton } from "../ui/Skeleton"

interface Props {
    loading?: boolean
    className?: string
}

export const CalcCableAmotorI: React.FC<Props> = ({ loading, className }) => {
    const [power, setPower] = useState(''); //  P
    const [val3, setVal3] = useState('1.73') //
    const [voltage, setVoltage] = useState('0.38') // U
    const [powerFactor, setPowerFactor] = useState(''); // cos f
    const [KPD, setKPD] = useState('')

    const [result, setResult] = useState(''); // result

    const [error, setError] = useState('') // error


    const calculateCurrent = () => {
        const powerNumeric = parseFloat(power.replace(/,/g, '.'));
        const val3Numeric = parseFloat(val3.replace(/,/g, '.'));
        const voltageNumeric = parseFloat(voltage.replace(/,/g, '.'));
        const powerFactorNumeric = parseFloat(powerFactor.replace(/,/g, '.'));
        const KPDNumeric = parseFloat(KPD.replace(/,/g, '.'));

        if (!isNaN(powerNumeric) && !isNaN(powerFactorNumeric) && !isNaN(voltageNumeric) && !isNaN(KPDNumeric)) {
        const current = powerNumeric / (val3Numeric * voltageNumeric * powerFactorNumeric * KPDNumeric);
        const resultValue = (` ${current.toFixed(5)} Ампер`);
        setResult(resultValue)
        setError('')
        } else {
        setError('Пожалуйста, введите корректные данные.');
        }
    };

    return (
        <>
        <WhiteBlock className={`top-2 text-md px-1 xl:sticky xl:top-4 xl:w-[450px] xl:text-xl lg:sticky lg:top-4 lg:w-[450px] lg:text-lg md:relative md:w-full md:text-md ${className || ''}`}>
            <h1>Расчет номинального тока двигателя Iном</h1>
            <br />
            <CalcInput
            lable="Мощность, кВт:" 
            value={power} 
            onChange={(e) => setPower(e.target.value)} name={"Name"}
            className="h-10 text-md mb-5"
            />
            <br />
            <CalcInput 
            lable={"корень из 3:"} 
            value={val3} 
            onChange={(e) => setVal3(e.target.value)}
            className="h-10 text-md mb-5"
            />
            <br />
            <CalcInput 
            lable={"Линейное (межфазное) U, кВ:"} 
            value={voltage} 
            onChange={(e) => setVoltage(e.target.value)}
            className="h-10 text-md mb-5"
            />
            <br />
            <CalcInput 
            lable={"Коэффициент мощности:"} 
            value={powerFactor} 
            onChange={(e) => setPowerFactor(e.target.value)}
            className="h-10 text-md mb-5"
            />
            <br />
            <CalcInput 
            lable={"КПД:"} 
            value={KPD} 
            onChange={(e) => setKPD(e.target.value)}
            className="h-10 text-md mb-5"
            />
            <br />
            <section>
                Ток номинальный двигателя
            <br />
                <article className="flex flex-col gap-1">
                    <span className="text-xl">Результат:</span>
                    {loading ? (
                        <Skeleton className="h-11 w-48"/> 
                        ) : (
                        <>
                            <span className="h-11 text-[34px] font-extrabold mb-2">{result}</span>
                            {error && <span className="text-red-500">{error}</span>}
                        </>
                    )}
                </article>
            </section>
            <div className="flex justify-between">
            <CalcButton onClick={calculateCurrent} title="Рассчет"/>
            <CalcButton className="" title="Отчет"/>
            <CalcButton className="" title="Выбор сечения"/>
            </div>
        </WhiteBlock>
        </>
    )
}